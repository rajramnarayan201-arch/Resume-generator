(() => {
  const STORAGE_KEY = 'resume_studio_resumes_v1';
  const DRAFT_KEY = 'resume_studio_draft_v2';

  const TEMPLATES = [
    {
      id: 'yellow-arch',
      name: 'Yellow Arch',
      tag: 'Popular',
      sample: {
        fullName: 'Muhammad Musthak',
        jobTitle: 'Dropshipper',
        aboutMe: 'Self-employed Dropshipper, Video Editor, and Freelance Graphic Designer creating engaging visual content and high-converting online stores.',
        address: 'Street Address 0, New York,\nUnited States.',
        phone: '+91 98765 43210',
        email: 'hello@musthak.design',
        website: 'www.nextcartshop.fun',
        experiences: [
          {
            period: '2026 - Present',
            role: 'Dropshipper, Video Editor, Graphic designer',
            company: 'Self   UAE Company   Freelancer',
            description: 'Managing online sales and operations, editing videos for a UAE-based company, and creating engaging visual branding assets.',
          },
          {
            period: '2026',
            role: 'Digital Marketer',
            company: 'IBTE Dubai',
            description: 'Managed online campaigns, social media marketing, content creation, and lead generation with analytics.',
          },
        ],
        education: [
          { title: 'Visual Story Teller', school: 'Toledo Institute of Excellence', year: '2026-27' },
          { title: 'SSLC', school: 'St. Rita English Medium School', year: '2024-25' },
        ],
        skills: [
          { name: 'Photoshop', level: 5 },
          { name: 'After Effect', level: 4 },
          { name: 'Illustrator', level: 5 },
          { name: 'Shopify', level: 5 },
          { name: 'Indesign', level: 4 },
          { name: 'Google ads', level: 5 },
          { name: 'Meta ads', level: 5 },
        ],
        languages: ['English', 'Hindi'],
        references: [
          { name: 'Muhammad Mikdad', role: 'Video Editor & Graphic Designer', org: 'Freelancer' },
          { name: 'Mohammad Thoufeer', role: 'BCA, MCA', org: 'Self with Company' },
        ],
        interests: ['Travelling', 'Singing', 'Soccer', 'Swimming'],
      },
    },
    {
      id: 'olive-cream',
      name: 'Olive & Cream',
      tag: 'Student / Fresh',
      sample: {
        fullName: 'Olivia Wilson',
        jobTitle: 'Student',
        aboutMe: 'Business Administration student. I consider myself a responsible and orderly person looking forward to my first work experience.',
        address: '123 Anywhere St., Any city, State, Country 12345',
        phone: '(123) 456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.oliviawilson.co',
        experiences: [
          {
            period: '2024',
            role: 'Volunteer Coordinator',
            company: 'Velveral Foods Inc.',
            description: 'Participation in collections to distribute in low-income schools and community outreach events.',
          },
        ],
        education: [
          { title: 'Milemora University', school: 'Business Administration career, in progress.', year: '2024 - Present' },
          { title: 'Brayershire College', school: 'Higher Secondary Commerce', year: '2020-2024' },
        ],
        skills: [
          { name: 'Text processor', level: 5 },
          { name: 'Spreadsheet', level: 5 },
          { name: 'Slide presentation', level: 4 },
        ],
        languages: ['Native English', 'Advanced Spanish'],
        references: [],
        interests: ['Volunteering', 'Reading', 'Public Speaking'],
      },
    },
    {
      id: 'slate-pill',
      name: 'Slate Blue Pill',
      tag: 'Corporate',
      sample: {
        fullName: 'Donna Stroupe',
        jobTitle: 'Sales Representative',
        aboutMe: 'I am a Sales Representative who initializes and manages relationships with customers from initial outreach through closing.',
        address: '123 Anywhere St., Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'reallygreatsite.com',
        experiences: [
          {
            period: 'Aug 2018 - Present',
            role: 'Consumer Goods Seller',
            company: 'Timmerman Industries',
            description: 'Offer consumer goods packages to corporate clients, meet quarterly to renew services, and train junior agents.',
          },
          {
            period: 'Jul 2015 - Aug 2018',
            role: 'FMCG Sales Agent',
            company: 'Timmerman Industries',
            description: 'Visited corporate client offices to offer latest products and built long-term partnerships.',
          },
        ],
        education: [{ title: 'BA Sales and Commerce', school: 'Wardiere University', year: '2011 - 2015' }],
        skills: [
          { name: 'Consumer Goods', level: 5 },
          { name: 'Account Management', level: 5 },
          { name: 'Retail Strategy', level: 4 },
          { name: 'B2B Outreach', level: 5 },
        ],
        languages: ['English', 'French'],
        references: [
          { name: 'Estelle Darcy', role: 'Wardiere Inc. / CEO', org: '+123-456-7890' },
          { name: 'Harper Russo', role: 'Wardiere Inc. / Director', org: 'hello@reallygreatsite.com' },
        ],
        interests: ['Networking', 'Travel'],
      },
    },
    {
      id: 'charcoal-arch',
      name: 'Charcoal Arch',
      tag: 'Minimal Dark',
      sample: {
        fullName: 'Aarav Mehta',
        jobTitle: 'Graphics Designer',
        aboutMe: 'Creative designer crafting visual brand identities, print collateral, and high-impact digital campaigns for growing brands.',
        address: '123 Anywhere Street, Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.aarav.design',
        experiences: [
          {
            period: '2020 - 2023',
            role: 'Senior Graphic Designer',
            company: 'Fauget Studio',
            description: 'Created more than 100 graphic designs for enterprise companies and led multi-channel visual branding.',
          },
          {
            period: '2017 - 2019',
            role: 'Senior Graphic Designer',
            company: 'Larana, Inc',
            description: 'Delivered print, packaging, and digital design assets across fast-paced marketing sprints.',
          },
        ],
        education: [
          { title: 'Bachelor of Design', school: 'Wardiere University', year: '2011 - 2015' },
          { title: 'Master of Visual Arts', school: 'Wardiere University', year: '2014 - 2019' },
        ],
        skills: [
          { name: 'Web Design', level: 5 },
          { name: 'Branding', level: 6 },
          { name: 'Graphic Design', level: 6 },
          { name: 'SEO', level: 4 },
          { name: 'Marketing', level: 5 },
        ],
        languages: ['English', 'French'],
        references: [],
        interests: ['Typography', 'Photography'],
      },
    },
    {
      id: 'editorial-mono',
      name: 'Editorial Mono',
      tag: 'Executive',
      sample: {
        fullName: 'Henry Madison',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Multidisciplinary designer focused on editorial layouts, brand systems, and motion storytelling for global clients.',
        address: 'New York City - 000',
        phone: '+0000 1234 5678',
        email: 'info@yourmail.com',
        website: 'www.henrymadison.co',
        experiences: [
          { period: '2022 - Present', role: 'Senior Designer', company: 'Studio North', description: 'Leading editorial art direction, packaging systems, and brand campaigns.' },
          { period: '2019 - 2022', role: 'Visual Designer', company: 'Creative Labs', description: 'Designed responsive web interfaces and print publications.' },
        ],
        education: [{ title: 'Bachelors in Science', school: 'Asian University', year: '2005 - 2009' }],
        skills: [
          { name: 'Premiere Pro', level: 4 },
          { name: 'After Effect', level: 5 },
          { name: 'Photoshop', level: 6 },
          { name: 'Illustrator', level: 5 },
        ],
        languages: ['English', 'Urdu', 'Spanish'],
        references: [],
        interests: ['Cinema', 'Sketching'],
      },
    },
    {
      id: 'geometric-slate',
      name: 'Geometric Slate',
      tag: 'Modern Clean',
      sample: {
        fullName: 'Samia Rahaman',
        jobTitle: 'Graphics Designer',
        aboutMe: 'Detail-oriented Graphic Designer specializing in modern visual identity, typography, and brand storytelling.',
        address: '123 Anywhere Street, Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.samiadesign.co',
        experiences: [
          { period: '2020 - 2024', role: 'Senior Graphic Designer', company: 'Fauget Studio', description: 'Led visual brand campaigns and delivered high-craft digital and print design deliverables.' },
          { period: '2017 - 2019', role: 'Graphic Designer', company: 'Larana, Inc', description: 'Collaborated with marketing teams on product launches and social creative.' },
        ],
        education: [
          { title: 'Bachelor of Design', school: 'Wardiere University', year: '2011 - 2015' },
          { title: 'Masters in Design', school: 'Wardiere University', year: '2015 - 2019' },
        ],
        skills: [
          { name: 'Web Design', level: 5 },
          { name: 'Branding', level: 6 },
          { name: 'Graphic Design', level: 6 },
          { name: 'SEO', level: 4 },
          { name: 'Marketing', level: 5 },
        ],
        languages: ['English', 'French'],
        references: [],
        interests: ['Illustration', 'Art'],
      },
    },
    {
      id: 'emerald-pill',
      name: 'Emerald Pill',
      tag: 'Creative',
      sample: {
        fullName: 'Husnain Yousaf',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Creative Graphic Designer with expertise in branding, digital design, and visual communication.',
        address: 'P-31 Quzafi Bad St, FSD',
        phone: '03137840221',
        email: 'husnainy258@gmail.com',
        website: 'brandclickx.com',
        experiences: [
          { period: '2024 - 2025', role: 'Senior Graphic Designer', company: 'Brandclickx.com', description: 'Leading design projects, mentoring junior designers, and creating visual brand systems.' },
          { period: '2023 - 2024', role: 'Junior Graphic Designer', company: 'Brandclickx.com', description: 'Design creation, client revisions, and social media visual production.' },
        ],
        education: [
          { title: 'Masters Degree in Graphic Design', school: 'Eagle Eye Incubation Center', year: '2024 - 2025' },
          { title: 'EEIC Degree in Graphic Design', school: 'Eagle Eye Incubation Center', year: '2022 - 2024' },
        ],
        skills: [
          { name: 'Social Media Posts', level: 5 },
          { name: 'Banners', level: 4 },
          { name: 'LinkedIn Graphics', level: 5 },
          { name: 'Blog Visuals', level: 4 },
        ],
        languages: ['English', 'Urdu'],
        references: [{ name: 'Eagle Eye Center', role: 'First Certificate Award', org: '2025' }],
        interests: ['Branding', 'UI Design'],
      },
    },
    {
      id: 'classic-blue',
      name: 'Classic Academic',
      tag: 'Fresher / IT',
      sample: {
        fullName: 'Savita Kumari',
        jobTitle: 'Fresher | Aspiring Professional',
        aboutMe: 'To obtain a challenging position in a reputed organization where I can apply my skills, learn new technologies, and contribute to growth.',
        address: 'Sitamarhi, Bihar - 843302',
        phone: '+91 98765 43210',
        email: 'savita.kumari@gmail.com',
        website: 'www.portfolio.com/savita',
        experiences: [
          { period: 'Jun 2024 - Aug 2024', role: 'Intern - Web Development', company: 'ABC Solutions Pvt. Ltd., Patna', description: 'Developed responsive web pages using HTML, CSS, and JavaScript and collaborated with the development team.' },
        ],
        education: [
          { title: 'B.Sc. (Computer Science)', school: 'Mithila University, Darbhanga', year: '2021 - 2024' },
          { title: 'Intermediate (12th)', school: 'Bihar School Examination Board', year: '2019 - 2021' },
          { title: 'Matriculation (10th)', school: 'Bihar School Examination Board', year: '2018 - 2019' },
        ],
        skills: [
          { name: 'MS Office', level: 5 },
          { name: 'HTML, CSS', level: 5 },
          { name: 'Python (Basic)', level: 4 },
          { name: 'Canva', level: 5 },
          { name: 'Teamwork', level: 6 },
        ],
        languages: ['Hindi (Native)', 'English'],
        references: [
          { name: 'Prof. Rakesh Kumar', role: 'Head of Department, CS', org: 'Mithila University' },
          { name: 'Dr. Priya Singh', role: 'Placement Officer', org: 'Mithila University' },
        ],
        interests: ['Reading Books', 'Gardening', 'Traveling', 'Music'],
      },
    },
    {
      id: 'crimson-bold',
      name: 'Crimson Bold',
      tag: 'Marketing',
      sample: {
        fullName: 'Morgan Maxwell',
        jobTitle: 'Digital Marketing',
        aboutMe: 'Results-driven Digital Marketing specialist focused on growth campaigns, analytics, and social media advertising.',
        address: '123 Anywhere St., Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.reallygreatsite.com',
        experiences: [
          { period: '2022 - 2025', role: 'Digital Marketing Lead', company: 'Salford & Co.', description: 'Scaled paid acquisition and social campaigns with measurable ROI across global markets.' },
          { period: '2019 - 2022', role: 'Marketing Specialist', company: 'Studio Shodwe', description: 'Managed content strategy, data analytics, and multi-channel brand awareness.' },
        ],
        education: [
          { title: 'MBA Marketing', school: 'Fauget University', year: '2014 - 2017' },
          { title: 'BBA Commerce', school: 'Borcelle University', year: '2011 - 2014' },
        ],
        skills: [
          { name: 'Marketing Strategy', level: 5 },
          { name: 'Data Analysis', level: 5 },
          { name: 'Social Media Ads', level: 6 },
        ],
        languages: ['English'],
        references: [],
        interests: ['Analytics', 'Growth'],
      },
    },
    {
      id: 'dark-diagonal',
      name: 'Dark Diagonal Gold',
      tag: 'Analyst',
      sample: {
        fullName: 'Jenna Melinda',
        jobTitle: 'Business Analyst',
        aboutMe: 'Experienced professional with 10+ years of experience in analytical roles, business strategy, and product testing.',
        address: '480 Woodlands Park, Singapore',
        phone: '+65 123-456-7890',
        email: 'jennamelinda@helpshared.com',
        website: 'www.helpshared.com',
        experiences: [
          { period: '2018 - 2021', role: 'Lead Business Analyst', company: 'World Analysis Inc', description: 'Developed and executed a comprehensive testing plan resulting in 95% success rate and 10% revenue growth.' },
          { period: '2016 - 2018', role: 'Business Analyst', company: 'Desert Analytics, Inc', description: 'Analyzed data trends to predict outcomes of business decisions and reporting.' },
        ],
        education: [
          { title: 'B.Sc. Business Analytics', school: 'Massachusetts Institute', year: '2012 - 2015' },
          { title: 'B.A. Communication', school: 'East Georgia University', year: '2009 - 2012' },
        ],
        skills: [
          { name: 'Leadership', level: 5 },
          { name: 'Communication', level: 6 },
          { name: 'Active listening', level: 5 },
          { name: 'Writing', level: 5 },
        ],
        languages: ['English'],
        references: [],
        interests: ['Data', 'Strategy'],
      },
    },
    {
      id: 'midnight-gold',
      name: 'Midnight & Gold',
      tag: 'Bold Modern',
      sample: {
        fullName: 'Mathew Parker',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Creative Graphic Designer focused on clean typography, brand systems, and memorable editorial print layouts.',
        address: 'Your Street Address, City - 123',
        phone: '+000 123 456 789',
        email: 'yourname@gmail.com',
        website: 'yourwebsite.com',
        experiences: [
          { period: '2024 - Present', role: 'Senior Graphic Designer', company: 'California Studio', description: 'Directing brand identity systems, digital visuals, and print campaigns.' },
          { period: '2022 - 2024', role: 'Graphic Designer', company: 'Creative Agency USA', description: 'Produced marketing collateral, social campaigns, and packaging concepts.' },
        ],
        education: [{ title: 'Bachelor of Fine Arts', school: 'University of Design', year: '2017 - 2021' }],
        skills: [
          { name: 'Adobe Photoshop', level: 5 },
          { name: 'Adobe After Effects', level: 4 },
          { name: 'Adobe Illustrator', level: 5 },
          { name: 'Adobe Premiere Pro', level: 4 },
          { name: 'Adobe Indesign', level: 5 },
        ],
        languages: ['English'],
        references: [{ name: 'Daniel Vance', role: 'Director', org: '+1 234 56789' }],
        interests: ['Design', 'Motion'],
      },
    },
    {
      id: 'mocha-brown',
      name: 'Mocha Brown',
      tag: 'Warm Classic',
      sample: {
        fullName: 'Itsuki Takahashi',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Passionate graphic designer with a flair for creating visually captivating and effective design solutions.',
        address: 'Tokyo, Japan',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.reallygreatsite.com',
        experiences: [
          { period: '2020 - Present', role: 'Senior Graphic Designer', company: 'Rimberio Studio', description: 'Led cross-functional design teams to conceptualize and execute diverse print and digital brand assets.' },
          { period: '2019 - 2020', role: 'Senior Graphic Designer', company: 'Borcelle Agency', description: 'Crafted creative marketing visuals and contributed to high-impact brand launches.' },
        ],
        education: [
          { title: 'Master of Design Graphic', school: 'Wardiere Inc. University', year: '2017 - 2019' },
          { title: 'Bachelor of Design Graphic', school: 'Thynk Unlimited University', year: '2015 - 2017' },
        ],
        skills: [
          { name: 'Leadership', level: 5 },
          { name: 'Marketing', level: 5 },
          { name: 'Design Graphic', level: 6 },
          { name: 'Marketing Tools', level: 4 },
          { name: 'Responsibility', level: 6 },
        ],
        languages: ['Japanese', 'English'],
        references: [],
        interests: ['Editorial', 'Art'],
      },
    },
    {
      id: 'indigo-modern',
      name: 'Indigo Modern UI',
      tag: 'Tech / UI UX',
      sample: {
        fullName: 'Noah Simmons',
        jobTitle: 'UI UX Designer',
        aboutMe: 'Product-focused UI UX Designer with 5+ years of experience designing intuitive digital products and scalable design systems.',
        address: 'San Francisco, California, USA',
        phone: '(415) 555-0198',
        email: 'noah.simmons@email.com',
        website: 'noahsimmons.com',
        experiences: [
          { period: 'Feb 2022 - Present', role: 'Senior UI UX Designer', company: 'Finova Digital Banking', description: 'Led end-to-end design for mobile app used by 1M+ customers and maintained a scalable design system.' },
          { period: 'Jun 2019 - Jan 2022', role: 'UI UX Designer', company: 'HealthBridge Solutions', description: 'Designed patient portal and dashboard experiences used by 200K+ users.' },
        ],
        education: [{ title: 'B.Sc. Interaction Design', school: 'California College of the Arts', year: 'May 2017' }],
        skills: [
          { name: 'Figma', level: 6 },
          { name: 'Adobe XD', level: 5 },
          { name: 'User Research', level: 5 },
          { name: 'Wireframing', level: 6 },
          { name: 'Prototyping', level: 5 },
          { name: 'Design Systems', level: 6 },
        ],
        languages: ['English'],
        references: [{ name: 'Google UX Certificate', role: 'Winner Fintech Design Award', org: '2023' }],
        interests: ['Photography', 'Travel', 'Reading', 'Hiking', 'Music'],
      },
    },
    // ===== 7 NEW UNIQUE TEMPLATES FROM LATEST UPLOADS =====
    {
      id: 'teal-aqua',
      name: 'Teal Aqua Frame',
      tag: 'IT / Tech',
      sample: {
        fullName: 'Jonathan Jonhson',
        jobTitle: 'Computer Application Specialist',
        aboutMe: 'Dedicated Computer Application Specialist experienced in software training, UI prototyping, and enterprise system deployments.',
        address: '4181 Fairtrade Road, Wisconsin',
        phone: '(053) 123 4567',
        email: 'j.jonhson@gmail.com',
        website: 'jonathanapps.com',
        experiences: [
          { period: '2019 - 2020', role: 'Computer Application Intern', company: 'Apps Center Iowa', description: 'Assisted IT teams with enterprise application testing and workflow automation.' },
          { period: '2018 - 2019', role: 'UI | UX Designer OJT', company: 'Google LLC', description: 'Created interface mockups and usability documentation for internal tools.' },
        ],
        education: [
          { title: 'Computer Applications', school: 'Wisconsin State University', year: '2019' },
          { title: 'High School Diploma', school: 'Southwinds State School', year: '2018' },
        ],
        skills: [
          { name: 'Dreamweaver', level: 5 },
          { name: 'Photoshop', level: 5 },
          { name: 'Illustrator', level: 4 },
          { name: 'Flash', level: 4 },
          { name: 'Wordpress', level: 5 },
        ],
        languages: ['English', 'Spanish', 'German'],
        references: [],
        interests: ['Photography', 'Soccer', 'Music', 'Reading', 'Swimming'],
      },
    },
    {
      id: 'charcoal-mohite',
      name: 'Charcoal Portrait',
      tag: 'Designer',
      sample: {
        fullName: 'Rahul Mohite',
        jobTitle: 'Graphics Designer',
        aboutMe: 'Passionate Graphics Designer delivering clean branding, digital marketing assets, and web visuals for global businesses.',
        address: '123 Anywhere Street, Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.rahulmohite.design',
        experiences: [
          { period: '2020 - 2023', role: 'Senior Graphic Designer', company: 'Fauget Studio', description: 'Created more than 100 graphic designs for enterprise companies and led creative direction.' },
          { period: '2017 - 2019', role: 'Senior Graphic Designer', company: 'Larana, Inc', description: 'Completed complex branding and print design campaigns on tight timelines.' },
        ],
        education: [
          { title: 'Bachelor of Design (3.74)', school: 'Wardiere University', year: '2014 - 2019' },
          { title: 'Diploma in Visual Design (3.65)', school: 'Wardiere University', year: '2011 - 2015' },
        ],
        skills: [
          { name: 'Web Design', level: 5 },
          { name: 'Branding', level: 6 },
          { name: 'Graphic Design', level: 6 },
          { name: 'SEO', level: 4 },
          { name: 'Marketing', level: 5 },
        ],
        languages: ['Marathi', 'Hindi', 'French', 'English'],
        references: [],
        interests: ['Branding', 'Sketching'],
      },
    },
    {
      id: 'teal-peach',
      name: 'Teal & Peach Student',
      tag: 'Engineering / Student',
      sample: {
        fullName: 'Vishal Kumar',
        jobTitle: 'Student',
        aboutMe: 'Engineering student. I consider myself a responsible and orderly person looking forward to my first work experience.',
        address: 'Kalani Nagar, Indore (M.P.)',
        phone: '+91 9165776787',
        email: 'kunjeanvishal6787@gmail.com',
        website: 'www.vishalkumar.dev',
        experiences: [
          { period: '2024 - Present', role: 'Freelancer', company: 'Logo Design & Data Projects', description: 'Created logos for clients and participated in DataCode hands-on engineering workshops.' },
        ],
        education: [
          { title: 'Pursuing BTech in IT (1st Year)', school: 'Engineering Institute', year: '2024 - Present' },
          { title: 'Higher Secondary', school: 'Sainik School Kunjpura', year: '2022 - 2024' },
          { title: 'Senior High Secondary', school: 'Krishnagar Public School', year: '2020 - 2022' },
        ],
        skills: [
          { name: 'Python Programming', level: 5 },
          { name: 'Logo & Graphic Editing', level: 5 },
          { name: 'MySQL Database', level: 4 },
          { name: 'MS Office', level: 5 },
          { name: 'AI & ChatGPT Tools', level: 5 },
        ],
        languages: ['Native Hindi', 'English', 'Bengali'],
        references: [{ name: 'Sports Achievement', role: 'Hockey Interhouse Champion', org: 'IPSC Boxing Bronze Medalist' }],
        interests: ['Hockey', 'Boxing', 'Coding'],
      },
    },
    {
      id: 'slate-curve',
      name: 'Slate Curve Modern',
      tag: 'Stylish Dark',
      sample: {
        fullName: 'Rosa Maria Aguado',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Graphic Designer with expertise in branding & digital design. Skilled in crafting engaging visuals to meet client needs.',
        address: '123 Anywhere St., Any City',
        phone: '123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.reallygreatsite.com',
        experiences: [
          { period: '2024', role: 'Senior Graphic Designer', company: 'Larana Studio', description: 'Designed marketing materials, boosting client engagement across digital channels.' },
          { period: '2023', role: 'Intern Graphic Designer', company: 'Wardiere Studio', description: 'Developed branding projects for diverse industries.' },
          { period: '2022', role: 'Freelance Graphic Designer', company: 'Rimberio Studio', description: 'Developed custom designs for websites, social media, and print materials.' },
        ],
        education: [
          { title: 'Masters in Design', school: 'Wardiere University', year: '2020 - 2022' },
          { title: 'Bachelor of Arts', school: 'Larana University', year: '2016 - 2020' },
          { title: 'Foundation Design', school: 'Borcelle University', year: '2012 - 2016' },
        ],
        skills: [
          { name: 'Graphic Design', level: 6 },
          { name: 'UI/UX Design', level: 4 },
          { name: 'Editing Video', level: 4 },
          { name: 'Videographer', level: 4 },
          { name: 'Illustration', level: 5 },
        ],
        languages: ['English (Fluent)', 'French (Fluent)', 'German', 'Spanish'],
        references: [],
        interests: ['Visual Arts', 'Photography'],
      },
    },
    {
      id: 'rose-ribbon',
      name: 'Rose Mauve Ribbon',
      tag: 'Fresher',
      sample: {
        fullName: 'Sahib Khan',
        jobTitle: 'Graphic Designer',
        aboutMe: 'Enthusiastic individual eager to start a promising career, contribute positively to a team, and gain valuable experience.',
        address: 'New Delhi, India',
        phone: '+91 8954400000',
        email: '24billions@mail.com',
        website: 'www.sahibkhan.in',
        experiences: [
          { period: '2022 - Present', role: 'Graphic Design Trainee', company: 'Fresher Portfolio', description: 'Built clean digital graphics, email templates, and branding presentations.' },
        ],
        education: [
          { title: 'B.Tech in Computer Science', school: 'Sunshine Engineering College, Mumbai', year: 'May 2022' },
          { title: 'Higher Secondary (12th)', school: 'Golden Valley Senior Secondary School', year: 'May 2018' },
          { title: 'Secondary (10th)', school: 'Bright Horizon Middle School', year: 'May 2016' },
        ],
        skills: [
          { name: 'Computer Skills', level: 5 },
          { name: 'Internet Browsing', level: 6 },
          { name: 'Email Communication', level: 5 },
          { name: 'File Management', level: 5 },
        ],
        languages: ['Hindi', 'English', 'French'],
        references: [],
        interests: ['Reading Books', 'Sports and Fitness', 'Music', 'Cooking'],
      },
    },
    {
      id: 'dark-boxed',
      name: 'Dark Boxed Editorial',
      tag: 'Fashion / Art',
      sample: {
        fullName: 'Juliana Silva',
        jobTitle: 'Fashion Designer',
        aboutMe: 'Innovative fashion designer with 9+ years of industry experience delivering seasonal collections, sketches, and client projects.',
        address: '123 Anywhere St., Any City',
        phone: '123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.julianasilva.co',
        experiences: [
          { period: '2012 - 2022', role: 'Fashion Designer', company: 'Borcelle | Any City', description: 'Developed more than 350 seasonal fashion style guides and negotiated with vendors saving 20% annual expense.' },
          { period: '2011 - 2012', role: 'Fashion Designer Intern', company: 'Borcelle | Any City', description: 'Assisted in merchandise assortment and created fresh sketches for seasonal lookbooks.' },
        ],
        education: [{ title: 'Bachelor of Arts in Fashion Design', school: 'Chidi Eze Fashion University', year: '2005 - 2009' }],
        skills: [
          { name: 'Apparel design', level: 6 },
          { name: 'Sketching', level: 6 },
          { name: 'Hand drawing', level: 5 },
          { name: 'Digital drawing', level: 5 },
          { name: 'Super eye for detail', level: 6 },
        ],
        languages: ['English', 'Portuguese'],
        references: [],
        interests: ['Fashion', 'Illustration'],
      },
    },
    {
      id: 'richard-charcoal',
      name: 'Charcoal Banner',
      tag: 'Clean Classic',
      sample: {
        fullName: 'Richard Sanchez',
        jobTitle: 'Graphics Designer',
        aboutMe: 'Creative Graphics Designer crafting clean brand systems, digital media visuals, and marketing campaigns.',
        address: '123 Anywhere Street, Any City',
        phone: '+123-456-7890',
        email: 'hello@reallygreatsite.com',
        website: 'www.richardsanchez.co',
        experiences: [
          { period: '2020 - 2025', role: 'Senior Graphic Designer', company: 'Studio 1', description: 'Created more than 100 graphic designs for large companies and delivered multi-platform brand kits.' },
          { period: '2017 - 2019', role: 'Senior Graphic Designer', company: 'Studio 2', description: 'Led visual design execution for print, web, and brand identity launches.' },
        ],
        education: [
          { title: 'Bachelor of Design (3.74)', school: 'Wardiere University', year: '2014 - 2019' },
          { title: 'Foundation Design (3.65)', school: 'Wardiere University', year: '2011 - 2015' },
        ],
        skills: [
          { name: 'Web Design', level: 5 },
          { name: 'Branding', level: 6 },
          { name: 'Graphic Design', level: 6 },
          { name: 'SEO', level: 4 },
          { name: 'Marketing', level: 5 },
        ],
        languages: ['English', 'French'],
        references: [],
        interests: ['Design', 'Minimalism'],
      },
    },
  ];

  const EMPTY_DATA = {
    templateId: 'yellow-arch',
    fullName: '',
    jobTitle: '',
    aboutMe: '',
    photo: '',
    photoZoom: 100,
    photoPosY: 0,
    address: '',
    phone: '',
    email: '',
    website: '',
    experiences: [{ period: '', role: '', company: '', description: '' }],
    education: [{ title: '', school: '', year: '' }],
    skills: [{ name: '', level: 4 }],
    languages: [],
    references: [{ name: '', role: '', org: '' }],
    interests: [],
  };

  let currentId = null;
  let state = {
    ...clone(EMPTY_DATA),
    ...clone(TEMPLATES[0].sample),
    templateId: 'yellow-arch',
  };

  const el = {
    viewHome: document.getElementById('viewHome'),
    viewTemplates: document.getElementById('viewTemplates'),
    viewLogin: document.getElementById('viewLogin'),
    studioSubbar: document.getElementById('studioSubbar'),
    mobileSwitcher: document.getElementById('mobileSwitcher'),
    builderWorkspace: document.getElementById('builderWorkspace'),
    resumePageBar: document.getElementById('resumePageBar'),

    heroMiniPreview: document.getElementById('heroMiniPreview'),
    showcaseGrid: document.getElementById('showcaseGrid'),
    templatesGrid: document.getElementById('templatesGrid'),

    btnNavChoose: document.getElementById('btnNavChoose'),
    btnHeroChoose: document.getElementById('btnHeroChoose'),
    btnShowcaseChoose: document.getElementById('btnShowcaseChoose'),
    btnBottomChoose: document.getElementById('btnBottomChoose'),
    btnContinueGuest: document.getElementById('btnContinueGuest'),
    loginForm: document.getElementById('loginForm'),

    btnSubBack: document.getElementById('btnSubBack'),
    btnTabFullBuilder: document.getElementById('btnTabFullBuilder'),
    btnTabPreviewPage: document.getElementById('btnTabPreviewPage'),
    templateSelect: document.getElementById('templateSelect'),

    btnSavedList: document.getElementById('btnSavedList'),
    savedCount: document.getElementById('savedCount'),
    btnLoadSample: document.getElementById('btnLoadSample'),
    btnClearForm: document.getElementById('btnClearForm'),
    btnCreatePage: document.getElementById('btnCreatePage'),
    btnGenerateBottom: document.getElementById('btnGenerateBottom'),

    mobileTabs: document.querySelectorAll('.mobile-tab'),

    photoInput: document.getElementById('photoInput'),
    btnRemovePhoto: document.getElementById('btnRemovePhoto'),
    photoZoom: document.getElementById('photoZoom'),
    photoPosY: document.getElementById('photoPosY'),
    zoomVal: document.getElementById('zoomVal'),
    posYVal: document.getElementById('posYVal'),
    thumbImg: document.getElementById('thumbImg'),
    thumbPlaceholder: document.getElementById('thumbPlaceholder'),
    fullName: document.getElementById('fullName'),
    jobTitle: document.getElementById('jobTitle'),
    aboutMe: document.getElementById('aboutMe'),
    address: document.getElementById('address'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),
    website: document.getElementById('website'),
    experienceList: document.getElementById('experienceList'),
    educationList: document.getElementById('educationList'),
    skillsList: document.getElementById('skillsList'),
    languagesList: document.getElementById('languagesList'),
    languageInput: document.getElementById('languageInput'),
    referenceList: document.getElementById('referenceList'),
    interestsList: document.getElementById('interestsList'),
    interestInput: document.getElementById('interestInput'),

    btnAddExp: document.getElementById('btnAddExp'),
    btnAddEdu: document.getElementById('btnAddEdu'),
    btnAddSkill: document.getElementById('btnAddSkill'),
    btnAddLanguage: document.getElementById('btnAddLanguage'),
    btnAddRef: document.getElementById('btnAddRef'),
    btnAddInterest: document.getElementById('btnAddInterest'),

    sheetStage: document.getElementById('sheetStage'),
    sheetScaler: document.getElementById('sheetScaler'),
    resumeSheet: document.getElementById('resumeSheet'),
    fitBadge: document.getElementById('fitBadge'),
    btnPrintPreview: document.getElementById('btnPrintPreview'),
    btnCopyShareLink: document.getElementById('btnCopyShareLink'),

    pageBarTitle: document.getElementById('pageBarTitle'),
    btnPageHome: document.getElementById('btnPageHome'),
    btnPageTemplates: document.getElementById('btnPageTemplates'),
    btnPageEdit: document.getElementById('btnPageEdit'),
    btnPageCopy: document.getElementById('btnPageCopy'),
    btnPagePrint: document.getElementById('btnPagePrint'),

    savedModal: document.getElementById('savedModal'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    savedResumesList: document.getElementById('savedResumesList'),
    toast: document.getElementById('toast'),
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.toast.hidden = true), 2600);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatStackedName(rawName) {
    const clean = (rawName || '').trim();
    if (!clean) return 'YOUR\nNAME';
    if (clean.includes('\n')) return clean;
    const words = clean.split(/\s+/);
    if (words.length >= 2) {
      return `${words[0]}\n${words.slice(1).join(' ')}`;
    }
    return clean;
  }

  function normalizeState(raw) {
    const base = clone(EMPTY_DATA);
    return {
      ...base,
      ...raw,
      templateId: TEMPLATES.some((t) => t.id === raw?.templateId) ? raw.templateId : 'yellow-arch',
      photoZoom: Number(raw?.photoZoom) || 100,
      photoPosY: Number(raw?.photoPosY) || 0,
      experiences: Array.isArray(raw?.experiences) ? raw.experiences : [],
      education: Array.isArray(raw?.education) ? raw.education : [],
      skills: Array.isArray(raw?.skills) ? raw.skills : [],
      languages: Array.isArray(raw?.languages) ? raw.languages : [],
      references: Array.isArray(raw?.references) ? raw.references : [],
      interests: Array.isArray(raw?.interests) ? raw.interests : [],
    };
  }

  function readLocalStore() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }
  function writeLocalStore(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch {
      // ignore
    }
  }
  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ currentId, state }));
    } catch {
      // ignore
    }
  }
  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed?.state) {
        currentId = parsed.currentId || null;
        state = normalizeState(parsed.state);
        return true;
      }
    } catch {
      // ignore
    }
    return false;
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 700;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          const isPng = file.type === 'image/png' || file.type === 'image/webp';
          resolve(isPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.88));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function photoMarkup(data, extraClass = '') {
    const style = `transform: translateY(${data.photoPosY || 0}px) scale(${(data.photoZoom || 100) / 100});`;
    if (data.photo) {
      return `<div class="rs-photo-box ${extraClass}"><img class="rs-photo-img" src="${data.photo}" style="${style}" alt="Portrait" /></div>`;
    }
    return `
      <div class="rs-photo-box ${extraClass}">
        <div class="rs-photo-fallback" aria-hidden="true">
          <svg viewBox="0 0 120 140" fill="none">
            <circle cx="60" cy="46" r="24" fill="currentColor" opacity="0.24" />
            <path d="M16 136C16 105 35 86 60 86C85 86 104 105 104 136" fill="currentColor" opacity="0.24" />
          </svg>
        </div>
      </div>
    `;
  }

  function cleanLists(d) {
    return {
      exps: (d.experiences || []).filter((x) => x.period?.trim() || x.role?.trim() || x.company?.trim() || x.description?.trim()),
      edus: (d.education || []).filter((e) => e.title?.trim() || e.school?.trim() || e.year?.trim()),
      skills: (d.skills || []).filter((s) => s.name?.trim()),
      langs: (d.languages || []).filter((l) => l.trim()),
      refs: (d.references || []).filter((r) => r.name?.trim() || r.role?.trim() || r.org?.trim()),
      ints: (d.interests || []).filter((i) => i.trim()),
    };
  }

  /* ==================== 20-TEMPLATE RENDER ENGINE ==================== */
  function renderResumeSheet(sheetEl, data) {
    const d = normalizeState(data);
    const tpl = d.templateId;
    const { exps, edus, skills, langs, refs, ints } = cleanLists(d);
    const nameStacked = formatStackedName(d.fullName);
    const nameSingle = (d.fullName || 'Your Name').replace(/\n/g, ' ').trim();
    const role = (d.jobTitle || 'Your Role').trim();
    const about = (d.aboutMe || '').trim();

    sheetEl.setAttribute('data-template', tpl);

    if (tpl === 'yellow-arch') {
      const triple = [
        { val: (d.phone || '').trim(), icon: '<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>' },
        { val: (d.email || '').trim(), icon: '<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>' },
        { val: (d.website || '').trim(), icon: '<path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>' },
      ].filter((r) => r.val);

      sheetEl.innerHTML = `
        <aside class="resume-sidebar">
          <div class="sidebar-gray-bg"></div>
          <div class="photo-halo"></div>
          ${photoMarkup(d, 'photo-arch')}
          <div class="sidebar-content">
            ${
              d.address.trim() || triple.length
                ? `<section class="sb-section">
                    <h2 class="tpl-heading">CONTACT</h2>
                    ${d.address.trim() ? `<div class="contact-address-row"><div class="icon-pill"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></div><div class="contact-address-text">${esc(d.address)}</div></div>` : ''}
                    ${triple.length ? `<div class="contact-triple-grid">${triple.map((r, i) => {
                      const cls = `${i === 0 ? 'is-first' : ''} ${i === triple.length - 1 ? 'is-last' : ''}`;
                      return `<div class="triple-icon-cell ${cls}"><svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor">${r.icon}</svg></div><div class="triple-text-cell ${cls}">${esc(r.val)}</div>`;
                    }).join('')}</div>` : ''}
                  </section>`
                : ''
            }
            ${edus.length ? `<section class="sb-section"><h2 class="tpl-heading">EDUCATION</h2>${edus.map((e) => `<div class="edu-item"><div class="edu-title">${esc(e.title)}</div><div class="edu-school">${esc(e.school)}</div><div class="edu-year">${esc(e.year)}</div></div>`).join('')}</section>` : ''}
            ${refs.length ? `<section class="sb-section"><h2 class="tpl-heading">REFERENCE</h2>${refs.map((r) => `<div class="ref-item"><div class="ref-bar"></div><div><div class="ref-name">${esc(r.name)}</div><div class="ref-role">${esc(r.role)}</div><div class="ref-org">${esc(r.org)}</div></div></div>`).join('')}</section>` : ''}
          </div>
        </aside>
        <div class="resume-main">
          <header class="tpl-header"><h1 class="tpl-name rs-name-case">${esc(nameStacked)}</h1><p class="tpl-role">${esc(role)}</p><div class="tpl-divider"></div></header>
          ${exps.length ? `<section class="main-section"><h2 class="tpl-heading">JOB EXPERIENCE</h2>${exps.map((x) => `<div class="exp-item"><div class="exp-period">${esc(x.period)}</div><div class="exp-role">${esc(x.role)}</div><div class="exp-company">${esc(x.company)}</div>${x.description ? `<div class="exp-desc-wrap"><div class="exp-bar"></div><p class="exp-desc">${esc(x.description)}</p></div>` : ''}</div>`).join('')}</section>` : ''}
          ${skills.length ? `<section class="main-section"><h2 class="tpl-heading">SKILLS_</h2><div class="tpl-skills-grid">${skills.map((s) => `<div class="skill-row"><span class="skill-name">${esc(s.name)}</span><span class="skill-dots">${Array.from({ length: 6 }, (_, i) => `<span class="skill-dot ${i < (Number(s.level) || 0) ? 'filled' : ''}"></span>`).join('')}</span></div>`).join('')}</div></section>` : ''}
          ${ints.length ? `<section class="main-section"><h2 class="tpl-heading">INTERESTS</h2><div class="tpl-interests-list">${ints.map((i) => `<div class="interest-item"><span class="interest-pill"></span><span>${esc(i)}</span></div>`).join('')}</div></section>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'olive-cream') {
      sheetEl.innerHTML = `
        <div class="oc-top-band"></div>
        <div class="oc-layout">
          <aside class="oc-sidebar">
            ${photoMarkup(d, 'oc-photo')}
            ${about ? `<h3 class="oc-sb-title">PROFILE</h3><p class="oc-sb-text">${esc(about)}</p>` : ''}
            <h3 class="oc-sb-title">CONTACT ME</h3>
            ${d.phone ? `<div class="oc-contact-item"><span>&#9742;</span><span>${esc(d.phone)}</span></div>` : ''}
            ${d.email ? `<div class="oc-contact-item"><span>&#9993;</span><span>${esc(d.email)}</span></div>` : ''}
            ${d.address ? `<div class="oc-contact-item"><span>&#9906;</span><span>${esc(d.address)}</span></div>` : ''}
          </aside>
          <div class="oc-main">
            <div class="oc-header-block">
              <h1 class="oc-name rs-name-case">${esc(nameStacked)}</h1>
              <p class="oc-role">${esc(role)}</p>
            </div>
            <div class="oc-body">
              ${edus.length ? `<div class="oc-sec"><div class="oc-sec-head"><span class="oc-chevron"></span><h2>EDUCATION</h2></div>${edus.map((e) => `<div class="oc-item"><div class="oc-item-title">${esc(e.title)}</div><div class="oc-item-sub">${esc(e.school)} ${esc(e.year)}</div></div>`).join('')}</div>` : ''}
              ${langs.length ? `<div class="oc-sec"><div class="oc-sec-head"><span class="oc-chevron"></span><h2>LANGUAGE</h2></div>${langs.map((l) => `<div class="oc-plain-line">${esc(l)}</div>`).join('')}</div>` : ''}
              ${skills.length ? `<div class="oc-sec"><div class="oc-sec-head"><span class="oc-chevron"></span><h2>COMPUTER SKILLS</h2></div>${skills.map((s) => `<div class="oc-plain-line">${esc(s.name)}</div>`).join('')}</div>` : ''}
              ${exps.length ? `<div class="oc-sec"><div class="oc-sec-head"><span class="oc-chevron"></span><h2>EXPERIENCE</h2></div>${exps.map((x) => `<div class="oc-item"><div class="oc-item-title">${esc(x.company || x.role)}</div><div class="oc-plain-line">${esc(x.description)}</div></div>`).join('')}</div>` : ''}
            </div>
          </div>
        </div>`;
      return;
    }

    if (tpl === 'slate-pill') {
      sheetEl.innerHTML = `
        <header class="sp-header">${photoMarkup(d, 'sp-photo')}<div class="sp-banner"><h1 class="rs-name-case">${esc(nameSingle)}</h1><p>${esc(role)}</p></div></header>
        <div class="sp-cols">
          <aside class="sp-left">
            ${d.email ? `<div class="sp-contact-line"><span>&#9993;</span><span>${esc(d.email)}</span></div>` : ''}
            ${d.phone ? `<div class="sp-contact-line"><span>&#9742;</span><span>${esc(d.phone)}</span></div>` : ''}
            ${d.address ? `<div class="sp-contact-line"><span>&#9906;</span><span>${esc(d.address)}</span></div>` : ''}
            ${d.website ? `<div class="sp-contact-line"><span>&#127760;</span><span>${esc(d.website)}</span></div>` : ''}
            ${edus.length ? `<h3 class="sp-heading">EDUCATION</h3>${edus.map((e) => `<div style="margin-bottom:12px;font-size:11.5px;"><strong>${esc(e.title)}</strong><div>${esc(e.school)}</div><div>${esc(e.year)}</div></div>`).join('')}` : ''}
            ${skills.length ? `<h3 class="sp-heading">SKILLS</h3><ul style="margin:0;padding-left:16px;font-size:11.5px;line-height:1.7;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
            ${langs.length ? `<h3 class="sp-heading">LANGUAGE</h3>${langs.map((l) => `<div style="font-size:11.5px;margin-bottom:4px;">${esc(l)}</div>`).join('')}` : ''}
          </aside>
          <div class="sp-right">
            ${about ? `<h3 class="sp-heading">About Me</h3><p class="sp-text">${esc(about)}</p>` : ''}
            ${exps.length ? `<h3 class="sp-heading">WORK EXPERIENCE</h3>${exps.map((x) => `<div style="margin-bottom:16px;font-size:11.5px;"><div style="color:#64748b;">${esc(x.period)} &bull; ${esc(x.company)}</div><strong style="font-size:12.5px;">${esc(x.role)}</strong><p class="sp-text" style="margin:4px 0 0;">${esc(x.description)}</p></div>`).join('')}` : ''}
            ${refs.length ? `<h3 class="sp-heading">REFERENCES</h3><div class="sp-ref-grid">${refs.map((r) => `<div style="font-size:11.5px;"><strong>${esc(r.name)}</strong><div>${esc(r.role)}</div><div>${esc(r.org)}</div></div>`).join('')}</div>` : ''}
          </div>
        </div>`;
      return;
    }

    if (tpl === 'charcoal-arch') {
      sheetEl.innerHTML = `
        <aside class="ca-sidebar">
          ${photoMarkup(d, 'ca-photo')}
          ${about ? `<div class="ca-sb-head"><span class="ca-sb-icon">i</span><span>About Me</span></div><p class="ca-sb-text">${esc(about)}</p>` : ''}
          <div class="ca-sb-head"><span class="ca-sb-icon">@</span><span>Contact</span></div>
          <div class="ca-sb-text">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div>
          ${skills.length ? `<div class="ca-sb-head"><span class="ca-sb-icon">&#9881;</span><span>Skills</span></div><ul class="ca-sb-text" style="padding-left:16px;margin:0;line-height:1.7;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
          ${langs.length ? `<div class="ca-sb-head"><span class="ca-sb-icon">A</span><span>Language</span></div><ul class="ca-sb-text" style="padding-left:16px;margin:0;line-height:1.7;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        </aside>
        <div class="ca-main">
          <h1 class="ca-name rs-name-case">${esc(nameSingle)}</h1>
          <p class="ca-role">${esc(role)}</p>
          ${edus.length ? `<div class="ca-sec-head"><span class="ca-sb-icon" style="background:#333;color:#fff;">E</span><span>Education</span></div>${edus.map((e) => `<div class="ca-timeline-item"><strong>(${esc(e.year)})</strong><div style="font-weight:700;font-size:12px;">${esc(e.school)}</div><div style="font-size:11.5px;color:#444;">${esc(e.title)}</div></div>`).join('')}` : ''}
          ${exps.length ? `<div class="ca-sec-head"><span class="ca-sb-icon" style="background:#333;color:#fff;">W</span><span>Experience</span></div>${exps.map((x) => `<div class="ca-timeline-item"><strong>(${esc(x.period)})</strong><div style="font-weight:700;font-size:12px;">${esc(x.role)}</div><div style="font-size:11.5px;color:#555;">${esc(x.company)}</div><p style="font-size:11px;margin:4px 0 0;color:#444;">${esc(x.description)}</p></div>`).join('')}` : ''}
        </div>`;
      return;
    }

    if (tpl === 'editorial-mono') {
      sheetEl.innerHTML = `
        <aside class="em-sidebar">
          ${photoMarkup(d, 'em-photo')}
          <div class="em-sb-body">
            <h1 class="em-name rs-name-case">${esc(nameStacked)}</h1>
            <p class="em-role">${esc(role)}</p>
            <div class="em-sb-head">Contact</div>
            <div style="font-size:11px;line-height:1.6;color:#e2e8f0;">
              ${d.email ? `<div><strong>Email:</strong><br/>${esc(d.email)}</div>` : ''}
              ${d.phone ? `<div style="margin-top:8px;"><strong>Phone:</strong><br/>${esc(d.phone)}</div>` : ''}
              ${d.address ? `<div style="margin-top:8px;"><strong>Address:</strong><br/>${esc(d.address)}</div>` : ''}
            </div>
            ${langs.length ? `<div class="em-sb-head">Languages</div>${langs.map((l, idx) => `<div class="em-bar-row"><span>${esc(l)}</span><div class="em-bar-track"><div class="em-bar-fill" style="width:${90 - idx * 15}%"></div></div></div>`).join('')}` : ''}
          </div>
        </aside>
        <div class="em-main">
          ${about ? `<div class="em-main-head">Profile</div><p style="font-size:11.5px;line-height:1.6;margin:0 0 26px;color:#4b5563;">${esc(about)}</p>` : ''}
          ${exps.length ? `<div class="em-main-head">Experience</div>${exps.map((x) => `<div class="em-two-col-row"><div><strong>${esc(x.role)}</strong><div>${esc(x.period)}</div><div>${esc(x.company)}</div></div><div style="color:#4b5563;">${esc(x.description)}</div></div>`).join('')}` : ''}
          ${edus.length ? `<div class="em-main-head" style="margin-top:22px;">Education</div>${edus.map((e) => `<div class="em-two-col-row"><div><strong>${esc(e.school)}</strong><div>${esc(e.year)}</div><div>${esc(e.title)}</div></div><div style="color:#4b5563;">Completed coursework and practical training in ${esc(e.title)}.</div></div>`).join('')}` : ''}
          ${skills.length ? `<div class="em-main-head" style="margin-top:22px;">Expertise</div><div class="em-skills-grid">${skills.map((s) => `<div class="em-bar-row"><span>${esc(s.name)}</span><div class="em-skill-track"><div class="em-skill-fill" style="width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}</div>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'geometric-slate') {
      sheetEl.innerHTML = `
        <div class="gs-top-bar"><div class="gs-top-strip"></div></div>
        <div class="gs-body">
          <aside class="gs-sidebar">
            ${photoMarkup(d, 'gs-photo')}
            ${about ? `<h3 style="margin:0 0 8px;font-size:15px;">About Me</h3><p style="font-size:11px;line-height:1.55;color:#444;margin:0 0 18px;">${esc(about)}</p>` : ''}
            <h3 style="margin:0 0 8px;font-size:15px;">Contact</h3>
            <div style="font-size:11px;line-height:1.7;color:#333;margin-bottom:18px;">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div>
            ${skills.length ? `<h3 style="margin:0 0 8px;font-size:15px;">Skills</h3><ul style="margin:0 0 18px;padding-left:16px;font-size:11px;line-height:1.7;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
            ${langs.length ? `<h3 style="margin:0 0 8px;font-size:15px;">Language</h3><ul style="margin:0;padding-left:16px;font-size:11px;line-height:1.7;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
          </aside>
          <div class="gs-main">
            <h1 class="gs-name rs-name-case">${esc(nameSingle)}</h1>
            <p class="gs-role">${esc(role)}</p>
            ${edus.length ? `<h3 style="margin:0 0 12px;font-size:16px;">Education</h3>${edus.map((e) => `<div style="border-left:2px solid #273742;padding-left:16px;margin-bottom:14px;"><strong>(${esc(e.year)})</strong><div style="font-weight:700;font-size:12px;">${esc(e.school)}</div><div style="font-size:11px;color:#555;">${esc(e.title)}</div></div>`).join('')}` : ''}
            ${exps.length ? `<h3 style="margin:24px 0 12px;font-size:16px;">Experience</h3>${exps.map((x) => `<div style="border-left:2px solid #273742;padding-left:16px;margin-bottom:16px;"><strong>(${esc(x.period)})</strong><div style="font-weight:700;font-size:12px;">${esc(x.role)}</div><div style="font-size:11px;color:#555;">${esc(x.company)}</div><p style="font-size:11px;margin:4px 0 0;color:#444;">${esc(x.description)}</p></div>`).join('')}` : ''}
          </div>
        </div>
        <div class="gs-bot-bar"></div>`;
      return;
    }

    if (tpl === 'emerald-pill') {
      sheetEl.innerHTML = `
        <div class="ep-top-banner">${photoMarkup(d, 'ep-photo')}<div class="ep-banner-text"><h1 class="rs-name-case">${esc(nameSingle)}</h1><div class="ep-role">${esc(role)}</div><p>${esc(about)}</p></div></div>
        <aside class="ep-sidebar"><div class="ep-sb-content">
          <div class="ep-pill-head">Contact</div>
          <div class="ep-sb-pad">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div style="margin-top:6px;">&#9993; ${esc(d.email)}</div>` : ''}${d.website ? `<div style="margin-top:6px;">&#127760; ${esc(d.website)}</div>` : ''}${d.address ? `<div style="margin-top:6px;">&#9906; ${esc(d.address)}</div>` : ''}</div>
          ${edus.length ? `<div class="ep-pill-head">Education</div><div class="ep-sb-pad">${edus.map((e) => `<div style="margin-bottom:12px;"><strong>${esc(e.school)}</strong><div>${esc(e.title)}</div><div>${esc(e.year)}</div></div>`).join('')}</div>` : ''}
          ${refs.length ? `<div class="ep-pill-head">Award / Ref</div><div class="ep-sb-pad">${refs.map((r) => `<div style="margin-bottom:10px;"><strong>${esc(r.name)}</strong><div>${esc(r.role)} ${esc(r.org)}</div></div>`).join('')}</div>` : ''}
        </div></aside>
        <div class="ep-main">
          ${exps.length ? `<div class="ep-pill-head">Work Experience</div><div class="ep-main-pad">${exps.map((x) => `<div style="margin-bottom:16px;font-size:11.5px;"><strong>${esc(x.company)} (${esc(x.period)})</strong><div style="font-weight:600;color:#083d37;">${esc(x.role)}</div><p style="margin:4px 0 0;color:#333;">${esc(x.description)}</p></div>`).join('')}</div>` : ''}
          ${skills.length ? `<div class="ep-pill-head">Skills</div><div class="ep-main-pad">${skills.map((s) => `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:12px;"><span>${esc(s.name)}</span><div class="ep-skill-track"><div class="ep-skill-fill" style="width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}</div>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'classic-blue') {
      sheetEl.innerHTML = `
        <header class="cb-header">${photoMarkup(d, 'cb-photo')}<div class="cb-head-info"><h1 class="rs-name-case">${esc(nameSingle)}</h1><div class="cb-role">${esc(role)}</div><div class="cb-contact-2col">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.website ? `<div>&#127760; ${esc(d.website)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div></div></header>
        <div class="cb-cols">
          <aside class="cb-sidebar">
            ${skills.length ? `<div class="cb-sec-title">SKILLS</div><ul style="margin:0;padding-left:16px;font-size:11px;line-height:1.7;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
            ${langs.length ? `<div class="cb-sec-title">LANGUAGES</div><ul style="margin:0;padding-left:16px;font-size:11px;line-height:1.7;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
            ${ints.length ? `<div class="cb-sec-title">INTERESTS</div><ul style="margin:0;padding-left:16px;font-size:11px;line-height:1.7;">${ints.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
          </aside>
          <div class="cb-main">
            ${about ? `<div class="cb-sec-title">CAREER OBJECTIVE</div><p style="font-size:11.5px;line-height:1.55;margin:0 0 14px;">${esc(about)}</p>` : ''}
            ${edus.length ? `<div class="cb-sec-title">EDUCATION</div><table class="cb-table"><thead><tr><th>Degree / Course</th><th>Institution</th><th>Year</th></tr></thead><tbody>${edus.map((e) => `<tr><td><strong>${esc(e.title)}</strong></td><td>${esc(e.school)}</td><td>${esc(e.year)}</td></tr>`).join('')}</tbody></table>` : ''}
            ${exps.length ? `<div class="cb-sec-title">EXPERIENCE</div>${exps.map((x) => `<div style="margin-bottom:12px;font-size:11px;"><div style="display:flex;justify-content:space-between;"><strong>${esc(x.role)}</strong><span>${esc(x.period)}</span></div><div style="color:#475569;">${esc(x.company)}</div><p style="margin:4px 0 0;">${esc(x.description)}</p></div>`).join('')}` : ''}
            ${refs.length ? `<div class="cb-sec-title">REFERENCES</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:11px;">${refs.map((r) => `<div><strong>${esc(r.name)}</strong><div>${esc(r.role)}</div><div>${esc(r.org)}</div></div>`).join('')}</div>` : ''}
          </div>
        </div>`;
      return;
    }

    if (tpl === 'crimson-bold') {
      sheetEl.innerHTML = `
        <div class="cr-top"><div class="cr-name-box"><h1 class="rs-name-case">${esc(nameStacked)}</h1><p>${esc(role)}</p></div>${photoMarkup(d, 'cr-photo')}</div>
        <div class="cr-about-banner"><span class="cr-about-pill">About me</span><p>${esc(about || 'Motivated professional dedicated to delivering measurable results and creative excellence.')}</p></div>
        <div class="cr-cols">
          <div>
            ${edus.length ? `<span class="cr-pill-head">Education</span>${edus.map((e) => `<div style="margin-bottom:16px;font-size:12px;"><strong>${esc(e.year)}</strong><div style="font-weight:700;">${esc(e.school)}</div><div>${esc(e.title)}</div></div>`).join('')}` : ''}
            ${skills.length ? `<span class="cr-pill-head">Skills</span><div class="cr-rings-grid">${skills.slice(0, 6).map((s) => {
              const pct = Math.min(100, Math.max(40, (Number(s.level) || 5) * 16));
              return `<div class="cr-ring-wrap"><div class="cr-ring" style="background:conic-gradient(#7d0c13 ${pct}%, #e5e7eb 0)"><div class="cr-ring-inner">${pct}%</div></div><span style="font-size:11px;font-weight:700;">${esc(s.name)}</span></div>`;
            }).join('')}</div>` : ''}
          </div>
          <div class="cr-right">
            ${exps.length ? `<h2>Work Experience</h2>${exps.map((x) => `<div style="margin-bottom:18px;font-size:11.5px;"><strong>${esc(x.company)} (${esc(x.period)})</strong><div style="font-weight:600;color:#fde68a;">${esc(x.role)}</div><p style="margin:4px 0 0;line-height:1.5;color:#f3f4f6;">${esc(x.description)}</p></div>`).join('')}` : ''}
            <h2>Contact Me</h2>
            <div style="font-size:12px;line-height:1.8;">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.website ? `<div>&#127760; ${esc(d.website)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div>
          </div>
        </div>`;
      return;
    }

    if (tpl === 'dark-diagonal') {
      const parts = nameSingle.split(/\s+/);
      const first = parts[0] || 'YOUR';
      const rest = parts.slice(1).join(' ') || 'NAME';
      sheetEl.innerHTML = `
        <div class="dd-white-panel"></div>
        <div class="dd-layout">
          <aside class="dd-sidebar">
            <div class="dd-name-first rs-name-case">${esc(first)}</div>
            <div class="dd-name-last rs-name-case">${esc(rest)}</div>
            <div class="dd-role">${esc(role)}</div>
            ${about ? `<span class="dd-white-tag">Profile</span><p style="font-size:11px;line-height:1.55;color:#e5e7eb;margin:0 0 14px;">${esc(about)}</p>` : ''}
            ${skills.length ? `<span class="dd-white-tag">Skills</span>${skills.map((s) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;margin-bottom:8px;"><span>${esc(s.name)}</span><div style="width:82px;height:6px;background:#fff;"><div style="height:100%;background:#d9822b;width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}` : ''}
            <span class="dd-white-tag">Contact</span>
            <div style="font-size:11px;line-height:1.6;color:#e5e7eb;">${d.address ? `<div><strong style="color:#d9822b;">Address:</strong> ${esc(d.address)}</div>` : ''}${d.phone ? `<div><strong style="color:#d9822b;">Phone:</strong> ${esc(d.phone)}</div>` : ''}${d.email ? `<div><strong style="color:#d9822b;">Email:</strong> ${esc(d.email)}</div>` : ''}</div>
          </aside>
          <div class="dd-main">
            ${photoMarkup(d, 'dd-photo')}
            ${edus.length ? `<h3 style="margin:0 0 12px;font-size:15px;color:#d9822b;text-transform:uppercase;">Education</h3>${edus.map((e) => `<div style="display:grid;grid-template-columns:100px 1fr;gap:12px;margin-bottom:10px;font-size:11.5px;"><span>${esc(e.year)}</span><div><strong style="color:#d9822b;">${esc(e.school)}</strong><div>${esc(e.title)}</div></div></div>`).join('')}` : ''}
            <hr style="border:none;border-top:1.5px solid #252525;margin:18px 0;" />
            ${exps.length ? `<h3 style="margin:0 0 12px;font-size:15px;color:#d9822b;text-transform:uppercase;">Experience</h3>${exps.map((x) => `<div style="margin-bottom:14px;font-size:11.5px;"><div><strong>${esc(x.period)}</strong> &nbsp; <strong style="color:#d9822b;">${esc(x.company)}</strong></div><div style="font-weight:700;">${esc(x.role)}</div><p style="margin:4px 0 0;color:#444;">${esc(x.description)}</p></div>`).join('')}` : ''}
          </div>
        </div>`;
      return;
    }

    if (tpl === 'midnight-gold') {
      sheetEl.innerHTML = `
        <aside class="mg-sidebar">${photoMarkup(d, 'mg-photo')}<div class="mg-sb-dark">
          ${edus.length ? `<span class="mg-yellow-tag">EDUCATION</span>${edus.map((e) => `<div style="margin-bottom:12px;font-size:11px;"><strong>${esc(e.title)}</strong><div>${esc(e.school)}</div><div>${esc(e.year)}</div></div>`).join('')}` : ''}
          ${refs.length ? `<span class="mg-yellow-tag">REFERENCE</span>${refs.map((r) => `<div style="margin-bottom:10px;font-size:11px;"><strong>${esc(r.name)}</strong><div>${esc(r.role)}</div><div>${esc(r.org)}</div></div>`).join('')}` : ''}
          <div style="margin-top:20px;">${d.phone ? `<div class="mg-contact-stripe"><strong>Phone</strong><div>${esc(d.phone)}</div></div>` : ''}${d.email ? `<div class="mg-contact-stripe"><strong>Email</strong><div>${esc(d.email)}</div></div>` : ''}${d.website ? `<div class="mg-contact-stripe"><strong>Website</strong><div>${esc(d.website)}</div></div>` : ''}${d.address ? `<div class="mg-contact-stripe"><strong>Address</strong><div>${esc(d.address)}</div></div>` : ''}</div>
        </div></aside>
        <div class="mg-main">
          <div class="mg-top-pill"></div>
          <h1 class="mg-name rs-name-case">${esc(nameStacked)}</h1>
          <p class="mg-role">${esc(role)}</p>
          ${about ? `<span class="mg-yellow-tag">ABOUT ME</span><p style="font-size:11.5px;line-height:1.55;color:#444;">${esc(about)}</p>` : ''}
          ${exps.length ? `<span class="mg-yellow-tag">WORK EXPERIENCE</span>${exps.map((x) => `<div style="display:grid;grid-template-columns:92px 1fr;gap:12px;margin-bottom:14px;font-size:11px;"><strong>${esc(x.period)}</strong><div><strong style="text-transform:uppercase;">${esc(x.role)}</strong><div style="color:#555;">${esc(x.company)}</div><p style="margin:4px 0 0;color:#444;">${esc(x.description)}</p></div></div>`).join('')}` : ''}
          ${skills.length ? `<span class="mg-yellow-tag">SOFTWARE SKILL</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;margin-top:8px;">${skills.map((s) => `<div style="font-size:11.5px;"><div style="margin-bottom:4px;font-weight:600;">${esc(s.name)}</div><div style="height:4px;background:#e5e7eb;"><div style="height:100%;background:#1f2024;width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}</div>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'mocha-brown') {
      sheetEl.innerHTML = `
        <div class="mb-banner"><div><h1 class="rs-name-case" style="margin:0;font-size:36px;font-weight:800;line-height:1.08;white-space:pre-line;">${esc(nameStacked)}</h1><p style="margin:8px 0 0;font-size:14px;letter-spacing:1.5px;text-transform:uppercase;">${esc(role)}</p></div></div>
        <div class="mb-cols">
          <aside class="mb-sidebar">${photoMarkup(d, 'mb-photo')}<div class="mb-sb-mid">
            <h3 style="margin:0 0 12px;font-size:16px;text-transform:uppercase;">CONTACT ME</h3>
            <div style="font-size:11.5px;line-height:1.8;margin-bottom:22px;">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.website ? `<div>&#127760; ${esc(d.website)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}</div>
            ${skills.length ? `<h3 style="margin:0 0 12px;font-size:16px;text-transform:uppercase;">SKILLS</h3>${skills.map((s) => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;margin-bottom:9px;"><span>${esc(s.name)}</span><div style="width:76px;height:8px;border-radius:4px;background:#fff;overflow:hidden;"><div style="height:100%;background:#b89778;width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}` : ''}
          </div>${edus.length ? `<div class="mb-sb-edu"><h3 style="margin:0 0 12px;font-size:16px;">Education</h3>${edus.map((e) => `<div style="margin-bottom:12px;font-size:11.5px;"><div>${esc(e.year)}</div><strong>${esc(e.school)}</strong><div>${esc(e.title)}</div></div>`).join('')}</div>` : ''}</aside>
          <div class="mb-main">
            ${about ? `<h3 style="margin:0 0 10px;font-size:18px;">ABOUT ME</h3><p style="font-size:12px;line-height:1.6;color:#444;margin:0 0 26px;">${esc(about)}</p>` : ''}
            ${exps.length ? `<h3 style="margin:0 0 14px;font-size:18px;">Work Experience</h3>${exps.map((x) => `<div style="margin-bottom:18px;font-size:12px;"><strong>${esc(x.role)}</strong><div style="color:#666;">${esc(x.company)} | ${esc(x.period)}</div><p style="margin:5px 0 0;line-height:1.55;color:#444;">${esc(x.description)}</p></div>`).join('')}` : ''}
          </div>
        </div>`;
      return;
    }

    if (tpl === 'indigo-modern') {
      sheetEl.innerHTML = `
        <div class="im-top">
          <aside class="im-sidebar">
            <div class="im-photo-card">${photoMarkup(d, 'im-photo')}<div class="im-id-pad"><h1 class="rs-name-case" style="margin:0;font-size:24px;font-weight:800;line-height:1.1;white-space:pre-line;">${esc(nameStacked)}</h1><div style="font-size:11.5px;color:#93c5fd;font-weight:700;letter-spacing:1px;margin-top:4px;text-transform:uppercase;">${esc(role)}</div></div></div>
            <div style="font-size:11px;line-height:1.7;margin-bottom:20px;color:#e2e8f0;"><strong style="display:block;font-size:13px;margin-bottom:8px;">CONTACT</strong>${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}${d.website ? `<div>&#127760; ${esc(d.website)}</div>` : ''}</div>
            ${skills.length ? `<div style="font-size:11px;"><strong style="display:block;font-size:13px;margin-bottom:10px;">SKILLS</strong>${skills.map((s) => `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><span>${esc(s.name)}</span><span>${Array.from({ length: 6 }, (_, i) => `<span style="display:inline-block;width:6px;height:6px;border-radius:50%;margin-left:3px;background:${i < (Number(s.level) || 4) ? '#818cf8' : '#334155'}"></span>`).join('')}</span></div>`).join('')}</div>` : ''}
          </aside>
          <div class="im-main">
            ${about ? `<div class="im-sec-head"><span class="im-icon-circle">&#9786;</span><span>ABOUT ME</span></div><p style="font-size:11.5px;line-height:1.6;color:#334155;margin:0 0 18px;">${esc(about)}</p>` : ''}
            ${exps.length ? `<div class="im-sec-head"><span class="im-icon-circle">&#9733;</span><span>EXPERIENCE</span></div>${exps.map((x) => `<div style="border-left:2px solid #c7d2fe;padding-left:14px;margin-bottom:14px;font-size:11.5px;"><div style="display:flex;justify-content:space-between;"><strong>${esc(x.role)}</strong><span style="color:#64748b;font-size:10.5px;">${esc(x.period)}</span></div><div style="color:#4f46e5;font-weight:600;">${esc(x.company)}</div><p style="margin:4px 0 0;color:#475569;">${esc(x.description)}</p></div>`).join('')}` : ''}
            <div class="im-bottom-grid">
              ${edus.length ? `<div><div class="im-sec-head"><span class="im-icon-circle">E</span><span>EDUCATION</span></div>${edus.map((e) => `<div style="font-size:10.5px;margin-bottom:8px;"><strong>${esc(e.title)}</strong><div>${esc(e.school)}</div><div>${esc(e.year)}</div></div>`).join('')}</div>` : '<div></div>'}
              ${langs.length ? `<div><div class="im-sec-head"><span class="im-icon-circle">L</span><span>LANGUAGES</span></div>${langs.map((l) => `<div style="font-size:11px;margin-bottom:4px;">&bull; ${esc(l)}</div>`).join('')}</div>` : '<div></div>'}
              ${refs.length ? `<div><div class="im-sec-head"><span class="im-icon-circle">R</span><span>HIGHLIGHTS</span></div>${refs.map((r) => `<div style="font-size:10.5px;margin-bottom:8px;"><strong>${esc(r.name)}</strong><div>${esc(r.role)}</div></div>`).join('')}</div>` : '<div></div>'}
            </div>
          </div>
        </div>
        ${ints.length ? `<div class="im-footer-interests"><strong style="font-size:13px;color:#1b2848;">INTERESTS</strong><div style="display:flex;gap:18px;flex-wrap:wrap;font-size:11.5px;color:#334155;font-weight:600;">${ints.map((i) => `<span>&bull; ${esc(i)}</span>`).join('')}</div></div>` : ''}`;
      return;
    }

    if (tpl === 'teal-aqua') {
      sheetEl.innerHTML = `
        <div class="ta-name-box"><h1>${esc(nameSingle)}</h1><p>${esc(role)}</p></div>
        ${photoMarkup(d, 'ta-photo')}
        <aside class="ta-sidebar">
          <div class="ta-sb-head">Contact</div>
          <div style="font-size:11px;line-height:1.6;">
            ${d.address ? `<div><strong>Address</strong><div>${esc(d.address)}</div></div>` : ''}
            ${d.phone ? `<div style="margin-top:8px;"><strong>Phone</strong><div>${esc(d.phone)}</div></div>` : ''}
            ${d.email ? `<div style="margin-top:8px;"><strong>Email</strong><div>${esc(d.email)}</div></div>` : ''}
            ${d.website ? `<div style="margin-top:8px;"><strong>Website</strong><div>${esc(d.website)}</div></div>` : ''}
          </div>
          ${skills.length ? `<div class="ta-sb-head">Skills</div>${skills.map((s) => `<div class="ta-sq-row"><span>${esc(s.name)}</span><span class="ta-sq-dots">${Array.from({ length: 5 }, (_, i) => `<span class="ta-sq ${i < Math.min(5, Number(s.level) || 4) ? 'filled' : ''}"></span>`).join('')}</span></div>`).join('')}` : ''}
          ${langs.length ? `<div class="ta-sb-head">Language</div>${langs.map((l, idx) => `<div class="ta-sq-row"><span>${esc(l)}</span><span class="ta-sq-dots">${Array.from({ length: 5 }, (_, i) => `<span class="ta-sq ${i < Math.max(2, 5 - idx) ? 'filled' : ''}"></span>`).join('')}</span></div>`).join('')}` : ''}
        </aside>
        <div class="ta-main">
          ${about ? `<div class="ta-main-head">About</div><p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0;">${esc(about)}</p>` : ''}
          ${exps.length ? `<div class="ta-main-head">Intern Experience</div>${exps.map((x) => `<div style="display:flex;justify-content:space-between;gap:14px;margin-bottom:14px;font-size:11.5px;"><div><strong>${esc(x.company)}</strong><div style="font-weight:700;">${esc(x.role)}</div><p style="margin:4px 0 0;color:#475569;">${esc(x.description)}</p></div><div style="color:#59b4b4;font-weight:700;white-space:nowrap;">${esc(x.period)}</div></div>`).join('')}` : ''}
          ${edus.length ? `<div class="ta-main-head">Education</div>${edus.map((e) => `<div style="display:flex;justify-content:space-between;gap:14px;margin-bottom:12px;font-size:11.5px;"><div><strong>${esc(e.school)}</strong><div style="color:#475569;">${esc(e.title)}</div></div><div style="color:#59b4b4;font-weight:700;white-space:nowrap;">${esc(e.year)}</div></div>`).join('')}` : ''}
          ${ints.length ? `<div class="ta-main-head">Hobbies</div><div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px;font-weight:600;color:#0f766e;">${ints.map((i) => `<span>&#9733; ${esc(i)}</span>`).join('')}</div>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'charcoal-mohite') {
      sheetEl.innerHTML = `
        <aside class="cm-sidebar">
          ${photoMarkup(d, 'cm-photo')}
          ${about ? `<div class="ca-sb-head" style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;margin:10px 0;"><span style="width:22px;height:22px;background:#fff;color:#333;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">i</span><span>About Me</span></div><p style="font-size:11.5px;line-height:1.55;color:#e5e5e5;margin:0 0 18px;">${esc(about)}</p>` : ''}
          <div style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;margin:18px 0 10px;"><span style="width:22px;height:22px;background:#fff;color:#333;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">@</span><span>Contact</span></div>
          <div style="font-size:11.5px;line-height:1.8;color:#e5e5e5;">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div>
          ${skills.length ? `<div style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;margin:22px 0 10px;"><span style="width:22px;height:22px;background:#fff;color:#333;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">&#9881;</span><span>Skills</span></div><ul style="margin:0;padding-left:18px;font-size:11.5px;line-height:1.75;color:#e5e5e5;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
          ${langs.length ? `<div style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:700;margin:22px 0 10px;"><span style="width:22px;height:22px;background:#fff;color:#333;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;">A</span><span>Language</span></div><div class="cm-lang-grid">${langs.map((l) => `<div>&bull; ${esc(l)}</div>`).join('')}</div>` : ''}
        </aside>
        <div class="cm-main">
          <h1 class="cm-name">${esc(nameSingle)}</h1>
          <p style="margin:6px 0 38px;font-size:17px;color:#444;">${esc(role)}</p>
          ${edus.length ? `<h2 style="font-size:18px;margin:0 0 14px;">Education</h2>${edus.map((e) => `<div style="border-left:2px solid #333;padding-left:18px;margin-bottom:16px;position:relative;"><span style="position:absolute;left:-5px;top:4px;width:8px;height:8px;border-radius:50%;background:#333;"></span><strong>(${esc(e.year)})</strong><div style="font-weight:700;font-size:12px;">${esc(e.school)}</div><div style="font-size:11.5px;color:#444;">${esc(e.title)}</div></div>`).join('')}` : ''}
          ${exps.length ? `<h2 style="font-size:18px;margin:28px 0 14px;">Experience</h2>${exps.map((x) => `<div style="border-left:2px solid #333;padding-left:18px;margin-bottom:18px;position:relative;"><span style="position:absolute;left:-5px;top:4px;width:8px;height:8px;border-radius:50%;background:#333;"></span><strong>(${esc(x.period)})</strong><div style="font-weight:700;font-size:12px;">${esc(x.role)}</div><div style="font-size:11.5px;color:#555;">${esc(x.company)}</div><p style="margin:4px 0 0;font-size:11px;color:#444;">${esc(x.description)}</p></div>`).join('')}` : ''}
        </div>`;
      return;
    }

    if (tpl === 'teal-peach') {
      const words = nameSingle.split(/\s+/);
      const firstW = (words[0] || 'YOUR').toUpperCase();
      const restW = (words.slice(1).join(' ') || 'NAME').toUpperCase();
      sheetEl.innerHTML = `
        <div class="tp-top-band"></div>
        <div class="tp-layout">
          <aside class="tp-sidebar">
            <div class="tp-name-left-box">
              <div style="font-size:34px;font-weight:800;color:#222;letter-spacing:2px;white-space:nowrap;">${esc(firstW)}</div>
            </div>
            ${about ? `<h3 style="margin:0 0 12px;font-size:15px;letter-spacing:1.2px;">PROFILE</h3><p style="font-family:'Lora',Georgia,serif;font-size:12.5px;line-height:1.65;margin:0 0 64px;">${esc(about)}</p>` : ''}
            <h3 style="margin:0 0 14px;font-size:15px;letter-spacing:1.2px;">CONTACT ME</h3>
            <div style="font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.85;">
              ${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}
              ${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}
              ${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}
            </div>
          </aside>
          <div class="tp-main">
            <div class="tp-name-right-box">
              <div style="font-size:34px;font-weight:800;color:#222;letter-spacing:2px;line-height:1.1;">${esc(restW)}</div>
              <p style="margin:10px 0 0;font-family:'Lora',Georgia,serif;font-style:italic;font-size:17px;color:#333;">${esc(role)}</p>
            </div>
            ${edus.length ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span class="tp-chevron"></span><h2 style="margin:0;font-size:15px;letter-spacing:1.2px;">EDUCATION</h2></div><ul style="margin:0 0 22px;padding-left:18px;font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.7;">${edus.map((e) => `<li>${esc(e.title)} &mdash; ${esc(e.school)} (${esc(e.year)})</li>`).join('')}</ul>` : ''}
            ${refs.length ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span class="tp-chevron"></span><h2 style="margin:0;font-size:15px;letter-spacing:1.2px;">ACHIEVEMENT</h2></div><ul style="margin:0 0 22px;padding-left:18px;font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.7;">${refs.map((r) => `<li>${esc(r.name)}: ${esc(r.role)} ${esc(r.org)}</li>`).join('')}</ul>` : ''}
            ${langs.length ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span class="tp-chevron"></span><h2 style="margin:0;font-size:15px;letter-spacing:1.2px;">LANGUAGE</h2></div><ul style="margin:0 0 22px;padding-left:18px;font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.7;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
            ${skills.length ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span class="tp-chevron"></span><h2 style="margin:0;font-size:15px;letter-spacing:1.2px;">SKILLS</h2></div><ul style="margin:0 0 22px;padding-left:18px;font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.7;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
            ${exps.length ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span class="tp-chevron"></span><h2 style="margin:0;font-size:15px;letter-spacing:1.2px;">EXPERIENCE</h2></div><ul style="margin:0;padding-left:18px;font-family:'Lora',Georgia,serif;font-size:12px;line-height:1.7;">${exps.map((x) => `<li><strong>${esc(x.role)}:</strong> ${esc(x.description)}</li>`).join('')}</ul>` : ''}
          </div>
        </div>`;
      return;
    }

    if (tpl === 'slate-curve') {
      sheetEl.innerHTML = `
        ${photoMarkup(d, 'sc-photo')}
        <div class="sc-top-pill"><h1 style="margin:0;font-size:29px;font-weight:800;">${esc(nameSingle)}</h1><p style="margin:6px 0 0;font-size:15px;color:#d1d5db;">${esc(role)}</p></div>
        <aside class="sc-sidebar">
          ${about ? `<h3 style="margin:0 0 8px;font-size:16px;border-bottom:1.5px solid #9ca3af;padding-bottom:6px;">About Me</h3><p style="font-size:11.5px;line-height:1.55;color:#e5e7eb;margin:0 0 24px;">${esc(about)}</p>` : ''}
          <h3 style="margin:0 0 10px;font-size:16px;border-bottom:1.5px solid #9ca3af;padding-bottom:6px;">Contact</h3>
          <div style="font-size:11.5px;line-height:1.85;color:#e5e7eb;margin-bottom:24px;">
            ${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}
            ${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}
            ${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}
            ${d.website ? `<div>&#127760; ${esc(d.website)}</div>` : ''}
          </div>
          ${langs.length ? `<h3 style="margin:0 0 10px;font-size:16px;border-bottom:1.5px solid #9ca3af;padding-bottom:6px;">Languages</h3>${langs.map((l) => `<div style="font-size:11.5px;margin-bottom:6px;"><strong>${esc(l)}</strong></div>`).join('')}` : ''}
        </aside>
        <div class="sc-main">
          ${about ? `<div class="sc-sec-title" style="margin-top:0;">Summary</div><p style="font-size:11.5px;line-height:1.55;color:#4b5563;">${esc(about)}</p>` : ''}
          ${edus.length ? `<div class="sc-sec-title">Education</div>${edus.map((e) => `<div style="display:grid;grid-template-columns:1fr 110px;gap:12px;margin-bottom:8px;font-size:11.5px;"><strong>${esc(e.school)} (${esc(e.title)})</strong><span style="color:#6b7280;">${esc(e.year)}</span></div>`).join('')}` : ''}
          ${exps.length ? `<div class="sc-sec-title">Work Experiences</div>${exps.map((x) => `<div style="display:grid;grid-template-columns:130px 1fr;gap:14px;margin-bottom:14px;font-size:11.5px;"><div><strong>${esc(x.company)}</strong><div style="color:#6b7280;">${esc(x.period)}</div></div><div><strong>${esc(x.role)}</strong><p style="margin:3px 0 0;color:#4b5563;">${esc(x.description)}</p></div></div>`).join('')}` : ''}
          ${skills.length ? `<div class="sc-sec-title">Skills</div>${skills.map((s) => `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:12px;"><strong>${esc(s.name)}</strong><div class="sc-bar-track"><div class="sc-bar-fill" style="width:${(Number(s.level) || 4) * 16.5}%"></div></div></div>`).join('')}` : ''}
        </div>`;
      return;
    }

    if (tpl === 'rose-ribbon') {
      sheetEl.innerHTML = `
        <aside class="rr-sidebar">
          ${photoMarkup(d, 'rr-photo')}
          <h1 style="margin:0;text-align:center;font-size:24px;font-weight:800;text-transform:uppercase;">${esc(nameSingle)}</h1>
          <p style="margin:4px 0 18px;text-align:center;font-size:13px;border-bottom:1.5px solid #24191e;padding-bottom:14px;">${esc(role)}</p>
          <h3 style="margin:0 0 8px;font-size:15px;">Contact</h3>
          <div style="font-size:11.5px;line-height:1.65;margin-bottom:18px;">
            ${d.phone ? `<div><strong>Phone:</strong> ${esc(d.phone)}</div>` : ''}
            ${d.email ? `<div><strong>Email:</strong> ${esc(d.email)}</div>` : ''}
            ${d.address ? `<div><strong>Address:</strong> ${esc(d.address)}</div>` : ''}
          </div>
          ${skills.length ? `<h3 style="margin:0 0 8px;font-size:15px;">Personal Skills</h3><ul style="margin:0 0 18px;padding-left:18px;font-size:11.5px;line-height:1.65;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
          ${langs.length ? `<h3 style="margin:0 0 8px;font-size:15px;">Language</h3><ul style="margin:0;padding-left:18px;font-size:11.5px;line-height:1.65;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        </aside>
        <div class="rr-main">
          ${about ? `<div class="rr-ribbon">Career Objective</div><div class="rr-pad"><p style="font-size:12px;line-height:1.6;margin:0;">${esc(about)}</p></div>` : ''}
          ${edus.length ? `<div class="rr-ribbon">Education</div><div class="rr-pad">${edus.map((e) => `<div style="margin-bottom:12px;font-size:11.5px;"><div style="display:flex;justify-content:space-between;"><strong>${esc(e.title)}</strong><strong>${esc(e.year)}</strong></div><div>${esc(e.school)}</div></div>`).join('')}</div>` : ''}
          ${exps.length ? `<div class="rr-ribbon">Experience</div><div class="rr-pad">${exps.map((x) => `<div style="margin-bottom:12px;font-size:11.5px;"><strong>${esc(x.role)} &bull; ${esc(x.company)} (${esc(x.period)})</strong><p style="margin:3px 0 0;">${esc(x.description)}</p></div>`).join('')}</div>` : ''}
          ${ints.length ? `<div class="rr-ribbon">HOBBIES</div><div class="rr-pad"><ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.7;">${ints.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>` : ''}
        </div>`;
      return;
    }

    if (tpl === 'dark-boxed') {
      sheetEl.innerHTML = `
        <aside class="db-sidebar">
          ${photoMarkup(d, 'db-photo')}
          <div class="db-sb-head">CONTACT</div>
          <div style="font-size:11.5px;line-height:1.7;color:#e5e7eb;">
            ${d.phone ? `<div><strong>Phone</strong><div>${esc(d.phone)}</div></div>` : ''}
            ${d.email ? `<div style="margin-top:8px;"><strong>Email</strong><div>${esc(d.email)}</div></div>` : ''}
            ${d.address ? `<div style="margin-top:8px;"><strong>Address</strong><div>${esc(d.address)}</div></div>` : ''}
          </div>
          ${edus.length ? `<div class="db-sb-head">EDUCATION</div>${edus.map((e) => `<div style="margin-bottom:10px;font-size:11.5px;"><strong>${esc(e.title)}</strong><div>${esc(e.school)}</div><div>${esc(e.year)}</div></div>`).join('')}` : ''}
          ${skills.length ? `<div class="db-sb-head">EXPERTISE</div><ul style="margin:0;padding-left:16px;font-size:11.5px;line-height:1.8;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
        </aside>
        <div class="db-main">
          <h1 style="margin:0;font-size:36px;font-weight:800;color:#222;text-transform:uppercase;">${esc(nameSingle)}</h1>
          <div class="db-role-bar">${esc(role)}</div>
          ${about ? `<div class="db-box"><div class="db-box-head">ABOUT ME</div><p style="margin:0;font-size:11.5px;line-height:1.6;color:#333;">${esc(about)}</p></div>` : ''}
          ${exps.length ? `<div class="db-box"><div class="db-box-head">EXPERIENCE</div>${exps.map((x) => `<div style="border-left:2px solid #3d3e40;padding-left:16px;margin-bottom:16px;position:relative;"><span style="position:absolute;left:-5px;top:4px;width:8px;height:8px;border-radius:50%;background:#3d3e40;"></span><div style="font-weight:700;font-size:11.5px;">${esc(x.period)}</div><div style="font-size:11.5px;color:#555;">${esc(x.company)}</div><strong style="font-size:12px;">${esc(x.role)}</strong><p style="margin:4px 0 0;font-size:11px;color:#444;">${esc(x.description)}</p></div>`).join('')}</div>` : ''}
        </div>`;
      return;
    }

    // Template 20: richard-charcoal (Richard Sanchez)
    sheetEl.innerHTML = `
      ${photoMarkup(d, 'rc-photo')}
      <div class="rc-top-band">
        <h1 class="rs-name-case" style="margin:0;font-size:34px;font-weight:800;line-height:1.05;white-space:pre-line;">${esc(nameStacked)}</h1>
        <p style="margin:8px 0 0;font-size:15px;color:#e2e8f0;">${esc(role)}</p>
      </div>
      <div class="rc-cols">
        <aside class="rc-sidebar">
          ${about ? `<h3 style="margin:0 0 10px;font-size:15px;font-weight:800;">About Me</h3><p style="font-size:11px;line-height:1.55;color:#333;margin:0 0 20px;">${esc(about)}</p>` : ''}
          <h3 style="margin:0 0 10px;font-size:15px;font-weight:800;">Contact</h3>
          <div style="font-size:11px;line-height:1.85;margin-bottom:20px;">${d.phone ? `<div>&#9742; ${esc(d.phone)}</div>` : ''}${d.email ? `<div>&#9993; ${esc(d.email)}</div>` : ''}${d.address ? `<div>&#9906; ${esc(d.address)}</div>` : ''}</div>
          ${skills.length ? `<h3 style="margin:0 0 10px;font-size:15px;font-weight:800;">Skills</h3><ul style="margin:0 0 20px;padding-left:16px;font-size:11px;line-height:1.8;">${skills.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}
          ${langs.length ? `<h3 style="margin:0 0 10px;font-size:15px;font-weight:800;">Language</h3><ul style="margin:0;padding-left:16px;font-size:11px;line-height:1.8;">${langs.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        </aside>
        <div class="rc-main">
          ${edus.length ? `<h2 style="margin:0 0 16px;font-size:18px;font-weight:800;">Education</h2>${edus.map((e) => `<div class="rc-dot-item"><span class="rc-big-dot"></span><div><strong>(${esc(e.year)})</strong><div style="font-weight:700;font-size:12px;">${esc(e.school)}</div><div style="font-size:11.5px;color:#444;">${esc(e.title)}</div></div></div>`).join('')}` : ''}
          ${exps.length ? `<h2 style="margin:26px 0 16px;font-size:18px;font-weight:800;">Experience</h2>${exps.map((x) => `<div class="rc-dot-item"><span class="rc-big-dot"></span><div><strong>(${esc(x.period)})</strong><div style="font-weight:700;font-size:12px;">${esc(x.role)}</div><div style="font-size:11.5px;color:#555;">${esc(x.company)}</div><p style="margin:4px 0 0;font-size:11px;color:#444;">${esc(x.description)}</p></div></div>`).join('')}` : ''}
        </div>
      </div>`;
  }

  function renderMiniPreview(frameEl, data, targetWidth) {
    const scale = targetWidth / 794;
    frameEl.innerHTML = `<div class="mini-resume-scaler" style="transform:scale(${scale})"><article class="resume-sheet"></article></div>`;
    renderResumeSheet(frameEl.querySelector('.resume-sheet'), data);
  }

  function buildShowcases() {
    renderMiniPreview(el.heroMiniPreview, { ...TEMPLATES[0].sample, templateId: 'yellow-arch' }, 318);

    const featuredIds = ['yellow-arch', 'teal-aqua', 'slate-curve', 'rose-ribbon', 'dark-boxed', 'indigo-modern'];
    const featured = featuredIds.map((id) => TEMPLATES.find((t) => t.id === id)).filter(Boolean);
    el.showcaseGrid.innerHTML = '';
    featured.forEach((tpl) => {
      const card = document.createElement('div');
      card.className = 'tpl-card';
      card.innerHTML = `
        <div class="mini-resume-frame"></div>
        <div class="tpl-card-meta"><strong>${esc(tpl.name)}</strong><span>${esc(tpl.tag)}</span></div>
        <button type="button" class="btn btn-primary btn-sm" data-pick-template="${tpl.id}">Use This Template</button>
      `;
      renderMiniPreview(card.querySelector('.mini-resume-frame'), { ...tpl.sample, templateId: tpl.id }, 222);
      el.showcaseGrid.appendChild(card);
    });

    el.templatesGrid.innerHTML = '';
    TEMPLATES.forEach((tpl, idx) => {
      const card = document.createElement('div');
      card.className = 'tpl-card';
      card.innerHTML = `
        <div class="mini-resume-frame"></div>
        <div class="tpl-card-meta"><strong>#${idx + 1} ${esc(tpl.name)}</strong><span>${esc(tpl.tag)}</span></div>
        <button type="button" class="btn btn-primary btn-sm" data-pick-template="${tpl.id}">Use Template</button>
      `;
      renderMiniPreview(card.querySelector('.mini-resume-frame'), { ...tpl.sample, templateId: tpl.id }, 222);
      el.templatesGrid.appendChild(card);
    });

    el.templateSelect.innerHTML = TEMPLATES.map((t, i) => `<option value="${t.id}">#${i + 1} ${esc(t.name)} (${esc(t.tag)})</option>`).join('');
  }

  /* ==================== SYNC FORM ==================== */
  function syncAllEditors() {
    el.templateSelect.value = state.templateId;
    el.fullName.value = (state.fullName || '').replace(/\n/g, ' ');
    el.jobTitle.value = state.jobTitle || '';
    el.aboutMe.value = state.aboutMe || '';
    el.address.value = state.address || '';
    el.phone.value = state.phone || '';
    el.email.value = state.email || '';
    el.website.value = state.website || '';
    el.photoZoom.value = state.photoZoom;
    el.photoPosY.value = state.photoPosY;
    el.zoomVal.textContent = `${state.photoZoom}%`;
    el.posYVal.textContent = `${state.photoPosY}px`;
    updatePhotoThumb();

    renderExperiencesEditor();
    renderEducationEditor();
    renderSkillsEditor();
    renderTagsEditor(el.languagesList, state.languages, 'data-remove-lang');
    renderReferencesEditor();
    renderTagsEditor(el.interestsList, state.interests, 'data-remove-interest');
  }

  function updatePhotoThumb() {
    if (state.photo) {
      el.thumbImg.src = state.photo;
      el.thumbImg.style.display = 'block';
      el.thumbImg.style.transform = `translateY(${state.photoPosY * 0.35}px) scale(${state.photoZoom / 100})`;
      el.thumbPlaceholder.style.display = 'none';
    } else {
      el.thumbImg.removeAttribute('src');
      el.thumbImg.style.display = 'none';
      el.thumbPlaceholder.style.display = 'block';
    }
  }

  function renderExperiencesEditor() {
    el.experienceList.innerHTML = '';
    state.experiences.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'repeater-item';
      card.innerHTML = `
        <div class="repeater-item-head"><span>Experience #${idx + 1}</span><button type="button" class="btn-danger-icon" data-remove-exp="${idx}">Remove</button></div>
        <div class="grid-2">
          <div class="field"><label>Period</label><input type="text" data-exp-field="period" data-idx="${idx}" value="${esc(item.period)}" /></div>
          <div class="field"><label>Job Role</label><input type="text" data-exp-field="role" data-idx="${idx}" value="${esc(item.role)}" /></div>
        </div>
        <div class="field"><label>Company</label><input type="text" data-exp-field="company" data-idx="${idx}" value="${esc(item.company)}" /></div>
        <div class="field"><label>Description</label><textarea rows="2" data-exp-field="description" data-idx="${idx}">${esc(item.description)}</textarea></div>
      `;
      el.experienceList.appendChild(card);
    });
  }

  function renderEducationEditor() {
    el.educationList.innerHTML = '';
    state.education.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'repeater-item';
      card.innerHTML = `
        <div class="repeater-item-head"><span>Education #${idx + 1}</span><button type="button" class="btn-danger-icon" data-remove-edu="${idx}">Remove</button></div>
        <div class="field"><label>Degree / Course</label><input type="text" data-edu-field="title" data-idx="${idx}" value="${esc(item.title)}" /></div>
        <div class="grid-2">
          <div class="field"><label>School / College</label><input type="text" data-edu-field="school" data-idx="${idx}" value="${esc(item.school)}" /></div>
          <div class="field"><label>Year</label><input type="text" data-edu-field="year" data-idx="${idx}" value="${esc(item.year)}" /></div>
        </div>
      `;
      el.educationList.appendChild(card);
    });
  }

  function renderSkillsEditor() {
    el.skillsList.innerHTML = '';
    state.skills.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'skill-editor-row';
      const dotsHtml = Array.from({ length: 6 }, (_, i) => `<button type="button" class="dot-btn ${i + 1 <= item.level ? 'active' : ''}" data-skill-dot="${idx}" data-level="${i + 1}"></button>`).join('');
      row.innerHTML = `
        <input type="text" data-skill-name="${idx}" value="${esc(item.name)}" placeholder="Skill name" />
        <div class="dot-picker">${dotsHtml}</div>
        <button type="button" class="btn-danger-icon" data-remove-skill="${idx}">&times;</button>
      `;
      el.skillsList.appendChild(row);
    });
  }

  function renderReferencesEditor() {
    el.referenceList.innerHTML = '';
    state.references.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'repeater-item';
      card.innerHTML = `
        <div class="repeater-item-head"><span>Reference #${idx + 1}</span><button type="button" class="btn-danger-icon" data-remove-ref="${idx}">Remove</button></div>
        <div class="grid-3">
          <div class="field"><label>Name</label><input type="text" data-ref-field="name" data-idx="${idx}" value="${esc(item.name)}" /></div>
          <div class="field"><label>Title / Award</label><input type="text" data-ref-field="role" data-idx="${idx}" value="${esc(item.role)}" /></div>
          <div class="field"><label>Company / Contact</label><input type="text" data-ref-field="org" data-idx="${idx}" value="${esc(item.org)}" /></div>
        </div>
      `;
      el.referenceList.appendChild(card);
    });
  }

  function renderTagsEditor(container, items, attrName) {
    container.innerHTML = '';
    items.forEach((item, idx) => {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.innerHTML = `${esc(item)} <button type="button" ${attrName}="${idx}">&times;</button>`;
      container.appendChild(chip);
    });
  }

  function renderLivePreview() {
    renderResumeSheet(el.resumeSheet, state);
    const cleanTitle = (state.fullName || 'Resume').replace(/\s+/g, ' ').trim();
    el.pageBarTitle.textContent = `${cleanTitle} — A4 Resume Page`;
    requestAnimationFrame(() => {
      scalePreviewSheet();
      const h = el.resumeSheet.scrollHeight;
      el.fitBadge.textContent = h <= 1140 ? 'Fits 1 A4 Page' : 'Longer than 1 A4 Page';
      el.fitBadge.classList.toggle('warn', h > 1140);
    });
  }

  function scalePreviewSheet() {
    const available = el.sheetStage.clientWidth;
    if (!available || available < 120) return;
    const scale = Math.min(1, (available - 8) / 794);
    el.sheetScaler.style.transform = `scale(${scale})`;
    const sheetHeight = el.resumeSheet.offsetHeight || 1123;
    el.sheetStage.style.height = `${Math.ceil(sheetHeight * scale) + 28}px`;
  }

  /* ==================== NAVIGATION ==================== */
  function showView(viewName) {
    document.body.classList.toggle('page-mode', viewName === 'page');
    document.body.dataset.view = viewName;

    el.viewHome.hidden = viewName !== 'home';
    el.viewTemplates.hidden = viewName !== 'templates';
    el.viewLogin.hidden = viewName !== 'login';

    const inWorkspace = viewName === 'builder' || viewName === 'page';
    el.builderWorkspace.hidden = !inWorkspace;
    el.studioSubbar.hidden = viewName !== 'builder';
    el.mobileSwitcher.hidden = viewName !== 'builder';
    el.resumePageBar.hidden = viewName !== 'page';

    if (viewName === 'builder') {
      el.btnTabFullBuilder.classList.add('active');
      el.btnTabPreviewPage.classList.remove('active');
    } else if (viewName === 'page') {
      el.builderWorkspace.dataset.mobilePane = 'preview';
      el.btnTabPreviewPage.classList.add('active');
    }

    if (inWorkspace) {
      syncAllEditors();
      renderLivePreview();
      requestAnimationFrame(scalePreviewSheet);
      setTimeout(scalePreviewSheet, 60);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function navigateTo(path, replace = false) {
    if (replace) history.replaceState({}, '', path);
    else history.pushState({}, '', path);
    handleRoute();
  }

  async function handleRoute() {
    const pathname = window.location.pathname;

    const rMatch = pathname.match(/^\/r\/([a-zA-Z0-9_-]+)\/?$/);
    if (rMatch) {
      const rec = await fetchResumeById(rMatch[1]);
      if (rec) {
        currentId = rec.id;
        state = normalizeState(rec.data);
        showView('page');
        document.title = `${(state.fullName || 'Resume').replace(/\s+/g, ' ')} | A4 Resume Page`;
        return;
      }
      showToast('Resume not found');
      navigateTo('/', true);
      return;
    }

    if (pathname === '/templates' || pathname === '/choose') {
      showView('templates');
      document.title = '20 Professional Resume Templates — ResumeCraft';
    } else if (pathname === '/builder' || pathname === '/edit') {
      showView('builder');
      document.title = 'Fill Resume Details — ResumeCraft';
    } else if (pathname === '/login') {
      showView('login');
      document.title = 'Login (Optional) — ResumeCraft';
    } else {
      showView('home');
      document.title = 'ResumeCraft — Best Professional Resume in 5 Min';
    }
  }

  /* ==================== API / SAVE ==================== */
  async function saveCurrentResume() {
    const payload = clone(state);
    try {
      const resp = await fetch('/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: currentId, data: payload }),
      });
      if (resp.ok) {
        const result = await resp.json();
        currentId = result.id;
        const local = readLocalStore();
        local[currentId] = result.resume;
        writeLocalStore(local);
        saveDraft();
        refreshSavedCount();
        return result.id;
      }
    } catch {
      // fallback
    }
    const id = currentId || `resume-${Date.now().toString(36)}`;
    currentId = id;
    const local = readLocalStore();
    const now = new Date().toISOString();
    local[id] = { id, data: payload, createdAt: local[id]?.createdAt || now, updatedAt: now };
    writeLocalStore(local);
    saveDraft();
    refreshSavedCount();
    return id;
  }

  async function fetchResumeById(id) {
    try {
      const resp = await fetch(`/api/resumes/${encodeURIComponent(id)}`);
      if (resp.ok) return await resp.json();
    } catch {
      // fallback
    }
    return readLocalStore()[id] || null;
  }

  async function listSavedResumes() {
    const map = new Map();
    Object.values(readLocalStore()).forEach((item) => {
      if (item?.id) {
        map.set(item.id, {
          id: item.id,
          fullName: item.data?.fullName || 'Untitled Resume',
          title: item.data?.jobTitle || '',
          updatedAt: item.updatedAt,
        });
      }
    });
    try {
      const resp = await fetch('/api/resumes');
      if (resp.ok) {
        const { resumes } = await resp.json();
        resumes.forEach((r) => map.set(r.id, r));
      }
    } catch {
      // ignore
    }
    return Array.from(map.values()).sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  }

  async function refreshSavedCount() {
    const list = await listSavedResumes();
    el.savedCount.textContent = String(list.length);
  }

  async function openCreateResumePage() {
    const id = await saveCurrentResume();
    navigateTo(`/r/${id}`);
    showToast('Ready A4 Resume Page created!');
  }

  async function copyShareUrl() {
    let id = currentId;
    if (!id) id = await saveCurrentResume();
    const url = `${window.location.origin}/r/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Resume page link copied!');
    } catch {
      prompt('Copy your resume page link:', url);
    }
  }

  async function openSavedModal() {
    el.savedModal.hidden = false;
    el.savedResumesList.innerHTML = '<p class="hint">Loading saved resumes...</p>';
    const items = await listSavedResumes();
    if (!items.length) {
      el.savedResumesList.innerHTML = '<p class="hint">No saved resume pages yet. Create one in 5 minutes!</p>';
      return;
    }
    el.savedResumesList.innerHTML = items
      .map(
        (item) => `
      <div class="saved-row">
        <div class="saved-row-info">
          <strong>${esc((item.fullName || 'Untitled').replace(/\s+/g, ' '))}</strong>
          <span>${esc(item.title || 'Resume')} &bull; /r/${esc(item.id)}</span>
        </div>
        <div class="saved-row-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open-id="${esc(item.id)}">Open A4 Page</button>
          <button type="button" class="btn btn-secondary btn-sm" data-edit-id="${esc(item.id)}">Details</button>
          <button type="button" class="btn-danger-icon" data-del-id="${esc(item.id)}">Delete</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  /* ==================== EVENTS ==================== */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        navigateTo(navEl.getAttribute('data-nav'));
        return;
      }
      const pickBtn = e.target.closest('[data-pick-template]');
      if (pickBtn) {
        const tplId = pickBtn.getAttribute('data-pick-template');
        const tpl = TEMPLATES.find((t) => t.id === tplId);
        if (tpl) {
          const isSample = TEMPLATES.some((t) => t.sample.fullName === state.fullName.replace(/\n/g, ' ').trim());
          if (!state.fullName.trim() || isSample) {
            state = { ...clone(EMPTY_DATA), ...clone(tpl.sample), templateId: tpl.id, photo: state.photo };
          } else {
            state.templateId = tpl.id;
          }
          saveDraft();
          navigateTo('/builder');
          showToast(`Selected: ${tpl.name}`);
        }
      }
    });

    document.getElementById('navHowItWorks')?.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('/');
      setTimeout(() => {
        document.getElementById('about-website')?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    });

    el.btnNavChoose.addEventListener('click', () => navigateTo('/templates'));
    el.btnHeroChoose.addEventListener('click', () => navigateTo('/templates'));
    el.btnShowcaseChoose.addEventListener('click', () => navigateTo('/templates'));
    el.btnBottomChoose.addEventListener('click', () => navigateTo('/templates'));

    el.btnContinueGuest.addEventListener('click', () => navigateTo('/templates'));
    el.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Signed in! Redirecting to templates...');
      navigateTo('/templates');
    });

    el.btnSubBack.addEventListener('click', () => navigateTo('/templates'));
    el.btnTabFullBuilder.addEventListener('click', () => navigateTo('/builder'));
    el.btnTabPreviewPage.addEventListener('click', openCreateResumePage);

    el.templateSelect.addEventListener('change', () => {
      state.templateId = el.templateSelect.value;
      saveDraft();
      renderLivePreview();
    });

    const bindFull = (input, key) => {
      input.addEventListener('input', () => {
        state[key] = input.value;
        saveDraft();
        renderLivePreview();
      });
    };
    bindFull(el.fullName, 'fullName');
    bindFull(el.jobTitle, 'jobTitle');
    bindFull(el.aboutMe, 'aboutMe');
    bindFull(el.address, 'address');
    bindFull(el.phone, 'phone');
    bindFull(el.email, 'email');
    bindFull(el.website, 'website');

    el.photoInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      state.photo = await compressImage(file);
      updatePhotoThumb();
      saveDraft();
      renderLivePreview();
      showToast('Portrait photo updated');
      el.photoInput.value = '';
    });

    el.btnRemovePhoto.addEventListener('click', () => {
      state.photo = '';
      updatePhotoThumb();
      saveDraft();
      renderLivePreview();
    });

    el.photoZoom.addEventListener('input', () => {
      state.photoZoom = Number(el.photoZoom.value);
      el.zoomVal.textContent = `${state.photoZoom}%`;
      updatePhotoThumb();
      saveDraft();
      renderLivePreview();
    });

    el.photoPosY.addEventListener('input', () => {
      state.photoPosY = Number(el.photoPosY.value);
      el.posYVal.textContent = `${state.photoPosY}px`;
      updatePhotoThumb();
      saveDraft();
      renderLivePreview();
    });

    el.btnAddExp.addEventListener('click', () => {
      state.experiences.push({ period: '', role: '', company: '', description: '' });
      renderExperiencesEditor();
      saveDraft();
      renderLivePreview();
    });
    el.experienceList.addEventListener('input', (e) => {
      const f = e.target.dataset.expField;
      const idx = Number(e.target.dataset.idx);
      if (f && state.experiences[idx]) {
        state.experiences[idx][f] = e.target.value;
        saveDraft();
        renderLivePreview();
      }
    });
    el.experienceList.addEventListener('click', (e) => {
      if (e.target.dataset.removeExp !== undefined) {
        state.experiences.splice(Number(e.target.dataset.removeExp), 1);
        renderExperiencesEditor();
        saveDraft();
        renderLivePreview();
      }
    });

    el.btnAddEdu.addEventListener('click', () => {
      state.education.push({ title: '', school: '', year: '' });
      renderEducationEditor();
      saveDraft();
      renderLivePreview();
    });
    el.educationList.addEventListener('input', (e) => {
      const f = e.target.dataset.eduField;
      const idx = Number(e.target.dataset.idx);
      if (f && state.education[idx]) {
        state.education[idx][f] = e.target.value;
        saveDraft();
        renderLivePreview();
      }
    });
    el.educationList.addEventListener('click', (e) => {
      if (e.target.dataset.removeEdu !== undefined) {
        state.education.splice(Number(e.target.dataset.removeEdu), 1);
        renderEducationEditor();
        saveDraft();
        renderLivePreview();
      }
    });

    el.btnAddSkill.addEventListener('click', () => {
      state.skills.push({ name: '', level: 5 });
      renderSkillsEditor();
      saveDraft();
      renderLivePreview();
    });
    el.skillsList.addEventListener('input', (e) => {
      const idx = e.target.dataset.skillName;
      if (idx !== undefined && state.skills[Number(idx)]) {
        state.skills[Number(idx)].name = e.target.value;
        saveDraft();
        renderLivePreview();
      }
    });
    el.skillsList.addEventListener('click', (e) => {
      if (e.target.dataset.skillDot !== undefined) {
        state.skills[Number(e.target.dataset.skillDot)].level = Number(e.target.dataset.level);
        renderSkillsEditor();
        saveDraft();
        renderLivePreview();
      } else if (e.target.dataset.removeSkill !== undefined) {
        state.skills.splice(Number(e.target.dataset.removeSkill), 1);
        renderSkillsEditor();
        saveDraft();
        renderLivePreview();
      }
    });

    const addTag = (input, arr, listEl, attr) => {
      const v = input.value.trim();
      if (!v) return;
      arr.push(v);
      input.value = '';
      renderTagsEditor(listEl, arr, attr);
      saveDraft();
      renderLivePreview();
    };
    el.btnAddLanguage.addEventListener('click', () => addTag(el.languageInput, state.languages, el.languagesList, 'data-remove-lang'));
    el.languageInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTag(el.languageInput, state.languages, el.languagesList, 'data-remove-lang');
      }
    });
    el.languagesList.addEventListener('click', (e) => {
      if (e.target.dataset.removeLang !== undefined) {
        state.languages.splice(Number(e.target.dataset.removeLang), 1);
        renderTagsEditor(el.languagesList, state.languages, 'data-remove-lang');
        saveDraft();
        renderLivePreview();
      }
    });

    el.btnAddInterest.addEventListener('click', () => addTag(el.interestInput, state.interests, el.interestsList, 'data-remove-interest'));
    el.interestInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTag(el.interestInput, state.interests, el.interestsList, 'data-remove-interest');
      }
    });
    el.interestsList.addEventListener('click', (e) => {
      if (e.target.dataset.removeInterest !== undefined) {
        state.interests.splice(Number(e.target.dataset.removeInterest), 1);
        renderTagsEditor(el.interestsList, state.interests, 'data-remove-interest');
        saveDraft();
        renderLivePreview();
      }
    });

    el.btnAddRef.addEventListener('click', () => {
      state.references.push({ name: '', role: '', org: '' });
      renderReferencesEditor();
      saveDraft();
      renderLivePreview();
    });
    el.referenceList.addEventListener('input', (e) => {
      const f = e.target.dataset.refField;
      const idx = Number(e.target.dataset.idx);
      if (f && state.references[idx]) {
        state.references[idx][f] = e.target.value;
        saveDraft();
        renderLivePreview();
      }
    });
    el.referenceList.addEventListener('click', (e) => {
      if (e.target.dataset.removeRef !== undefined) {
        state.references.splice(Number(e.target.dataset.removeRef), 1);
        renderReferencesEditor();
        saveDraft();
        renderLivePreview();
      }
    });

    el.btnLoadSample.addEventListener('click', () => {
      const tpl = TEMPLATES.find((t) => t.id === state.templateId) || TEMPLATES[0];
      currentId = null;
      state = { ...clone(EMPTY_DATA), ...clone(tpl.sample), templateId: tpl.id };
      syncAllEditors();
      saveDraft();
      renderLivePreview();
      showToast(`Loaded "${tpl.name}" sample details`);
    });

    el.btnClearForm.addEventListener('click', () => {
      const keepTpl = state.templateId;
      currentId = null;
      state = { ...clone(EMPTY_DATA), templateId: keepTpl };
      syncAllEditors();
      saveDraft();
      renderLivePreview();
      showToast('Cleared — enter your own details');
    });

    el.btnCreatePage.addEventListener('click', openCreateResumePage);
    el.btnGenerateBottom.addEventListener('click', openCreateResumePage);

    el.btnPageHome.addEventListener('click', () => navigateTo('/'));
    el.btnPageTemplates.addEventListener('click', () => navigateTo('/templates'));
    el.btnPageEdit.addEventListener('click', () => navigateTo('/builder'));

    el.btnPrintPreview.addEventListener('click', () => window.print());
    el.btnPagePrint.addEventListener('click', () => window.print());
    el.btnCopyShareLink.addEventListener('click', copyShareUrl);
    el.btnPageCopy.addEventListener('click', copyShareUrl);

    el.mobileTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        el.mobileTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        el.builderWorkspace.dataset.mobilePane = btn.dataset.pane;
        scalePreviewSheet();
      });
    });
    el.builderWorkspace.dataset.mobilePane = 'form';

    el.btnSavedList.addEventListener('click', openSavedModal);
    el.btnCloseModal.addEventListener('click', () => (el.savedModal.hidden = true));
    el.savedModal.addEventListener('click', (e) => {
      if (e.target === el.savedModal) el.savedModal.hidden = true;
    });
    el.savedResumesList.addEventListener('click', async (e) => {
      const openId = e.target.dataset.openId;
      const editId = e.target.dataset.editId;
      const delId = e.target.dataset.delId;
      if (openId || editId) {
        const rec = await fetchResumeById(openId || editId);
        if (!rec) return showToast('Resume not found');
        currentId = rec.id;
        state = normalizeState(rec.data);
        saveDraft();
        el.savedModal.hidden = true;
        navigateTo(openId ? `/r/${rec.id}` : '/builder');
      } else if (delId) {
        try {
          await fetch(`/api/resumes/${encodeURIComponent(delId)}`, { method: 'DELETE' });
        } catch {
          // ignore
        }
        const local = readLocalStore();
        delete local[delId];
        writeLocalStore(local);
        if (currentId === delId) currentId = null;
        refreshSavedCount();
        openSavedModal();
        showToast('Resume deleted');
      }
    });

    window.addEventListener('resize', scalePreviewSheet);
    window.addEventListener('popstate', handleRoute);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!el.builderWorkspace.hidden) scalePreviewSheet();
      });
    }
  }

  async function init() {
    el.savedModal.hidden = true;
    el.resumePageBar.hidden = true;
    el.toast.hidden = true;
    buildShowcases();
    bindEvents();
    loadDraft();
    await handleRoute();
    await refreshSavedCount();
  }

  init();
})();
