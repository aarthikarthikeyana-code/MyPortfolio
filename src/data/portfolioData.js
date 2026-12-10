export const PORTFOLIO_DATA = {
  owner: {
    name: 'AARTHI KARTHIKEYAN',
    titles: [
      'Frontend React.js Developer',
      'Web Developer',
      'Flutter Mobile Application Developer',
    ],
    experience: '4 Years 3 Months',
    summary:
      'Software Developer with 4 Years 3 Months of experience in web and mobile application development, specializing in Flutter, Dart and React.js. Experienced in developing responsive Android applications, modern web interfaces, reusable UI components and REST API integrations. Additional experience with Python Django, Neon PostgreSQL and database-driven application development. Passionate about building clean, scalable and user-friendly digital experiences.',
    photo: '/assets/images/aarthi-karthikeyan.jpg',
    resumeUrl: '/resume/Aarthi_Karthikeyan_Resume.pdf',
    resumeFileName: 'Aarthi_Karthikeyan_Resume.pdf',
    resumeViewUrl: '/resume/Aarthi_Karthikeyan_Resume.pdf',
    email: 'aarthiarunachalamk@gmail.com',
    phone: '+91 9994966924',
    location: 'Salem, India',
    portfolioUrl: 'https://myself-aarthi.vercel.app/',
    github: 'https://github.com/aarthikarthikeyana-code/MyPortfolio',
    // Add the real LinkedIn profile URL here to enable the LinkedIn contact entry.
    linkedin: '',
  },

  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Summary' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Resume' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  heroBadges: [
    'React.js',
    'Flutter',
    'Dart',
    'JavaScript ES6+',
    'Python Django',
    'Neon PostgreSQL',
    'REST APIs',
  ],

  skillCategories: [
    {
      title: 'Frontend',
      accent: '#7546E8',
      items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'jQuery'],
    },
    {
      title: 'Mobile',
      accent: '#6366F1',
      items: ['Flutter', 'Dart', 'Android'],
    },
    {
      title: 'Backend',
      accent: '#8B5CF6',
      items: ['Python', 'Django', 'REST APIs', 'JSON'],
    },
    {
      title: 'Database',
      accent: '#7C3AED',
      items: ['Neon PostgreSQL', 'SQL Server', 'MySQL'],
    },
    {
      title: 'UI/UX',
      accent: '#A78BFA',
      items: ['UI Design', 'Responsive Web Design'],
    },
    {
      title: 'Tools',
      accent: '#5B21B6',
      items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman'],
    },
  ],

  experience: [
    {
      company: 'BitByte Technologies – Salem',
      role: 'Android & Mobile App Developer',
      period: 'Jun 2026 – Present',
      badge: 'Current Role',
      stack: ['Flutter', 'Dart', 'React.js', 'Python Django', 'Neon PostgreSQL'],
      responsibilities: [
        'Developing end-to-end Android mobile applications using Flutter & Dart, integrated with scalable Python Django REST APIs and serverless Neon DB (PostgreSQL), deployed on Render.',
        'Building responsive React.js web interfaces and reusable UI components.',
        'Integrating Python Django REST APIs backed by Neon PostgreSQL.',
      ],
      apps: [
        {
          name: 'HRMS App',
          blurb: 'Employee attendance, leave approvals, salary slips & profile management.',
          stack: ['Flutter', 'Django', 'Neon DB', 'Render'],
        },
        {
          name: 'Agaram Super Market',
          blurb: 'Grocery retail app with dynamic catalogs, category filters & quick checkout.',
          stack: ['Flutter', 'Django', 'Neon DB', 'Render'],
        },
        {
          name: 'Billing Application',
          blurb: 'High-speed mobile POS billing, barcode scan, tax calculation & instant receipts.',
          stack: ['Flutter', 'Django', 'Neon DB', 'Render'],
        },
        {
          name: 'E-Commerce App',
          blurb: 'Online shopping store with secure checkout, payment gateway & order tracking.',
          stack: ['Flutter', 'Django', 'Neon DB', 'Render'],
        },
      ],
    },
    {
      company: 'Hubra Digital – Chennai',
      role: 'HTML Developer',
      period: 'Dec 2024 – Apr 2025',
      badge: 'Full-Time',
      stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive Web Design'],
      responsibilities: [
        'Built responsive web pages and pixel-accurate UI layouts with clean semantic HTML5 and CSS3.',
        'Ensured cross-browser compatibility and mobile-first responsiveness.',
      ],
    },
    {
      company: 'First QA Systems – Chennai',
      role: 'Web & Mobile Developer',
      period: 'Oct 2020 – May 2023',
      badge: '2 Years 8 Months',
      stack: ['Flutter', 'Dart', 'React.js', 'REST APIs', 'SQL Server'],
      responsibilities: [
        'Developed Flutter mobile applications including Track and Trace and Bee My Guest.',
        'Integrated RESTful APIs, JSON data flows, and SQL Server database operations.',
        'Improved UI architecture with reusable components and responsive layouts.',
      ],
    },
    {
      company: 'First QA Systems – Chennai',
      role: 'Web Designer – Inventory Management System',
      period: 'Oct 2019 – May 2020',
      badge: 'Design & UI',
      stack: ['UI Design', 'HTML5', 'CSS3', 'Responsive Web Design'],
      responsibilities: [
        'Designed clean, user-friendly interfaces for the Inventory Management System.',
        'Created wireframes, layouts, and responsive styling across desktop and tablet viewports.',
      ],
    },
    {
      company: 'Glosys Technology Solutions Pvt Ltd – Chennai',
      role: 'Front-End Web Developer',
      period: 'Nov 2017 – May 2018',
      badge: 'Early Career',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery'],
      responsibilities: [
        'Developed interactive front-end web modules using HTML, CSS, JavaScript, and jQuery.',
        'Collaborated with backend teams to integrate client interfaces with server endpoints.',
      ],
    },
  ],

  projects: [
    {
      id: 'athirai',
      title: 'ATHIRAI – Timeless Jewels',
      subtitle: 'Luxury Indian Heritage Jewellery Mobile App',
      theme: 'emerald-gold',
      device: 'phone',
      accent: '#d4af37',
      secondary: '#064e3b',
      description:
        'A luxury Indian heritage jewellery Android application featuring an emerald-green and antique-gold palace aesthetic, live 22K/24K/Silver bullion rates, curated collections, and royal atelier authentication.',
      stack: ['Flutter', 'Dart', 'Android', 'Python Django', 'Neon PostgreSQL'],
      screenshots: [
        { label: 'Splash Screen', src: '/assets/images/athirai/01-splash.jpg' },
        { label: 'Login Screen', src: '/assets/images/athirai/02-login.jpg' },
        { label: 'Home Dashboard', src: '/assets/images/athirai/03-dashboard.jpg' },
        { label: 'Collections', src: '/assets/images/athirai/04-collections.jpg' },
      ],
      video: null,
      highlights: [
        'Original emerald green & antique gold mobile screens preserved 1:1',
        'Live 22K, 24K Gold & Silver bullion rate ticker',
        'Heritage collections catalog with BIS Hallmark details',
      ],
    },
    {
      id: 'agaram',
      title: 'AGARAM – Supermarket',
      subtitle: 'Grocery Basket & Retail Delivery Application',
      theme: 'neon-emerald-cyan',
      device: 'phone',
      accent: '#00f0ff',
      secondary: '#065f46',
      description:
        'Android grocery & supermarket shopping application featuring dynamic grocery categories, daily offers, smart basket checkout, and real-time delivery tracking powered by Python Django & Neon PostgreSQL.',
      stack: ['Flutter', 'Dart', 'Android', 'Python Django', 'Neon PostgreSQL'],
      screenshots: [
        { label: 'Splash – Basket',  src: '/assets/images/agaram/01-splash-basket.jpg' },
        { label: 'Splash – Receipt', src: '/assets/images/agaram/02-splash-receipt.jpg' },
        { label: 'Splash – Barcode', src: '/assets/images/agaram/03-splash-barcode.jpg' },
        { label: 'Login',            src: '/assets/images/agaram/04-login.jpg' },
        { label: 'Home',             src: '/assets/images/agaram/05-home.jpg' },
        { label: 'Home – Banners',   src: '/assets/images/agaram/06-home2.jpg' },
        { label: 'Categories',       src: '/assets/images/agaram/07-categories.jpg' },
      ],
      video: null,
      highlights: [
        'Cinematic neon splash screens with live grocery basket animations',
        'Real-time inventory sync via Django REST APIs & Neon PostgreSQL',
        'Tamil & English localisation with category-based product grid',
        'Fast checkout, daily offers, and doorstep delivery slot selection',
      ],
    },
    {
      id: 'track-and-trace',
      title: 'Track and Trace',
      subtitle: 'Flutter Logistics & Shipment Tracking App',
      theme: 'royal-lavender',
      device: 'phone',
      accent: '#7546E8',
      secondary: '#3b0764',
      description:
        'Cross-platform Flutter logistics tracking mobile application for monitoring live shipments, route milestones, and delivery status updates via REST APIs.',
      stack: ['Flutter', 'Dart', 'REST APIs', 'Android', 'Mobile UI'],
      screenshots: [],
      video: null,
      highlights: [
        'Real-time consignment & route status tracking',
        'REST API integration with clean mobile UI',
        'Responsive Android layout & smooth state updates',
      ],
    },
    {
      id: 'bee-my-guest',
      title: 'Bee My Guest',
      subtitle: 'Hospitality Platform & Reusable UI Architecture',
      theme: 'royal-lavender',
      device: 'laptop',
      accent: '#8B5CF6',
      secondary: '#1e1b4b',
      description:
        'Hospitality reservation platform engineered with reusable Flutter UI components, clean architecture improvements, and relational SQL database integration.',
      stack: ['Flutter', 'Dart', 'SQL Server', 'UI Design', 'REST APIs'],
      screenshots: [],
      video: null,
      highlights: [
        'Modular reusable UI component architecture',
        'Streamlined guest booking & property management',
        'Relational SQL data persistence',
      ],
    },
    {
      id: 'inventory-management',
      title: 'Inventory Management System',
      subtitle: 'React.js Product & Stock Interface',
      theme: 'royal-lavender',
      device: 'laptop',
      accent: '#6366F1',
      secondary: '#17152A',
      description:
        'React.js product-management web interface featuring dynamic product listings, multi-parameter filtering, and REST API synchronization.',
      stack: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'REST APIs'],
      screenshots: [],
      video: null,
      highlights: [
        'Dynamic product listings & instant filtering',
        'Clean responsive web interface',
        'REST API integration for stock updates',
      ],
    },
  ],

  education: {
    degree: 'M.Sc. Software Systems (5-Year Integrated)',
    institution: 'Kongu Engineering College, Anna University',
    year: '2020',
    score: '83% Distinction',
    highlights: [
      'Object-Oriented Software Engineering',
      'Mobile Computing',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Distributed Networks',
      'Human-Computer Interaction',
    ],
  },
};
