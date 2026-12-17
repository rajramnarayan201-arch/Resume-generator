const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3456;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'resumes.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({}, null, 2), 'utf8');
  }
}

function readResumes() {
  ensureStorage();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw || '{}');
  } catch (err) {
    return {};
  }
}

function writeResumes(data) {
  ensureStorage();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function generateSlug(name) {
  const base = (name || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'resume';
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base}-${suffix}`;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req, maxBytes = 8 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  // API routes
  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/resumes' && req.method === 'GET') {
    const store = readResumes();
    const list = Object.values(store)
      .map((item) => ({
        id: item.id,
        fullName: item.data?.fullName || 'Untitled Resume',
        title: item.data?.jobTitle || '',
        updatedAt: item.updatedAt,
        createdAt: item.createdAt,
      }))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return sendJson(res, 200, { resumes: list });
  }

  if (pathname === '/api/resumes' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const data = body.data;
      if (!data || typeof data !== 'object') {
        return sendJson(res, 400, { error: 'Missing resume data' });
      }
      const store = readResumes();
      let id = body.id && typeof body.id === 'string' && store[body.id] ? body.id : '';
      if (!id) {
        do {
          id = generateSlug(data.fullName);
        } while (store[id]);
      }
      const now = new Date().toISOString();
      store[id] = {
        id,
        data,
        createdAt: store[id]?.createdAt || now,
        updatedAt: now,
      };
      writeResumes(store);
      return sendJson(res, 201, { id, url: `/r/${id}`, resume: store[id] });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  const singleMatch = pathname.match(/^\/api\/resumes\/([a-zA-Z0-9_-]+)$/);
  if (singleMatch) {
    const id = singleMatch[1];
    const store = readResumes();
    if (req.method === 'GET') {
      if (!store[id]) {
        return sendJson(res, 404, { error: 'Resume not found' });
      }
      return sendJson(res, 200, store[id]);
    }
    if (req.method === 'DELETE') {
      if (!store[id]) {
        return sendJson(res, 404, { error: 'Resume not found' });
      }
      delete store[id];
      writeResumes(store);
      return sendJson(res, 200, { deleted: true });
    }
  }

  // Dedicated SPA routes -> serve index.html
  if (
    /^\/r\/[a-zA-Z0-9_-]+\/?$/.test(pathname) ||
    ['/templates', '/builder', '/login'].includes(pathname)
  ) {
    return serveFile(res, path.join(PUBLIC_DIR, 'index.html'));
  }

  // Static files under public/
  const relPath = (pathname === '/' ? 'index.html' : pathname).replace(/^\/+/, '');
  const candidate = path.resolve(PUBLIC_DIR, relPath);
  if (candidate.startsWith(PUBLIC_DIR + path.sep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return serveFile(res, candidate);
  }

  return serveFile(res, path.join(PUBLIC_DIR, 'index.html'));
});

ensureStorage();
server.listen(PORT, () => {
  console.log(`Resume Builder server running at http://localhost:${PORT}`);
});
