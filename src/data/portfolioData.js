export const PERSONAL_INFO = {
  firstName: 'Archit',
  fullName: 'Archit Verma',
  displayHeroWord: 'ARCHIT',
  displayHeroLastName: 'VERMA',
  role: 'FULL STACK DEVELOPER',
  resumeRole: 'Full Stack Developer | MERN Stack Developer',
  headlineIntroStart: "Hi, I'm ",
  headlineIntroAccent: 'Archit',
  headlineIntroEnd:
    '. I build thoughtful digital products and modern web applications.',
  supportingIntro:
    'From interactive interfaces to full-stack applications, I enjoy transforming ideas into functional digital experiences.',
  email: 'work.architv@gmail.com',
  phone: '+91-7455072642',
  phoneHref: 'tel:+917455072642',
  github: 'https://github.com/architv-1',
  linkedin: 'https://www.linkedin.com/in/archit-verma-2b05a82a6/',
  resumePdfUrl: '/Archit_Verma.pdf',
  resumeFileName: 'Archit_Verma_Resume.pdf',
  statusLine: 'OPEN TO JUNIOR MERN & FULL STACK ROLES',
  location: 'India · Remote Ready',
};

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_FACTS = [
  { label: 'DEGREE', value: 'B.Tech CSE (2023–2027)' },
  { label: 'INSTITUTION', value: 'Hindustan College of Science & Technology' },
  { label: 'CORE STACK', value: 'MERN · Next.js · PostgreSQL · Socket.IO' },
  { label: 'RECENT ROLE', value: 'Frontend Intern · TechZypher IT Solutions' },
];

export const PROJECTS = [
  {
    id: 'kavro',
    index: '01',
    title: 'Kavro — AI-Powered Whiteboard',
    subtitle: 'Full-Stack Interactive Canvas & Natural-Language Diagramming',
    year: '2026',
    description:
      'A full-stack AI-powered whiteboard workspace with an infinite interactive canvas, project management, and persistent PostgreSQL storage. Integrates Groq AI APIs to generate system architecture diagrams, flowcharts, and web/mobile wireframes from natural language prompts with automated diagram validation.',
    highlights: [
      'Persistent workspace & project state modeled with PostgreSQL and Drizzle ORM',
      'Prompt-driven diagram, flowchart, and wireframe synthesis with schema validation',
      'Secure authentication and protected workspace routes powered by Clerk',
    ],
    tech: ['Next.js', 'React.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Clerk', 'Groq API'],
    image: '/images/kavro-hero.webp',
    secondaryImage: '/images/kavro-canvas.webp',
    imageAlt: 'Kavro AI-Powered Whiteboard landing interface and diagramming workspace',
    secondaryImageAlt: 'Kavro canvas showing AI-generated architecture diagrams, flowcharts, and UI wireframes',
    liveUrl: 'https://kavro-whiteboard.onrender.com/',
    repoUrl: 'https://github.com/architv-1',
    repoLabel: 'GitHub Profile',
  },
  {
    id: 'chat-app',
    index: '02',
    title: 'Real-Time Chat Application',
    subtitle: 'End-to-End MERN Messaging with Socket.IO & JWT Auth',
    year: '2026',
    description:
      'An independently engineered full-stack real-time messaging application. Combines RESTful Express APIs, MongoDB schema modeling, JWT and bcrypt authentication, Cloudinary media uploads, and bidirectional Socket.IO event streams mapped to active user sessions for instant message delivery.',
    highlights: [
      'Real-time bidirectional messaging and online/offline presence via Socket.IO',
      'Stateless JWT authentication middleware with bcrypt password hashing and protected routes',
      'Profile updates and image sharing backed by Cloudinary and MongoDB',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Cloudinary'],
    image: null,
    architecturePreview: true,
    repoUrl: 'https://github.com/architv-1/ChatApp',
    repoLabel: 'View Repository',
  },
  {
    id: 'veritalk',
    index: '03',
    title: 'VeriTalk AI — Interview Intelligence',
    subtitle: '1:1 WebRTC Video Room & Stylometric AI Telemetry Platform',
    year: '2026',
    description:
      'A human-in-the-loop technical interview platform combining peer-to-peer WebRTC video communication, asynchronous Socket.IO room telemetry, live browser speech-to-text transcription, and a Python FastAPI stylometric engine evaluating GPT-2 perplexity, burstiness, and response latency.',
    highlights: [
      '1:1 peer-to-peer WebRTC video & audio streaming with Split and Focus PiP layouts',
      'Real-time Node.js + Socket.IO signaling bridge for question dispatch and transcripts',
      'Python FastAPI integrity engine scoring response latency and stylometric signals',
    ],
    tech: ['React 19', 'Node.js', 'Socket.IO', 'WebRTC / PeerJS', 'FastAPI', 'GPT-2 Stylometry'],
    image: '/images/veritalk-ui.webp',
    imageAlt: 'VeriTalk AI Recruiter Cockpit displaying live room status, split video grid, and integrity guard',
    repoUrl: 'https://github.com/architv-1',
    repoLabel: 'GitHub Profile',
  },
];

export const EXPERIENCE = [
  {
    company: 'TechZypher IT Solutions Pvt. Ltd.',
    role: 'Frontend Developer Intern',
    period: 'June 2026 – September 2026',
    mode: 'Remote',
    summary:
      'Collaborated within an engineering team to ship responsive, production-ready web interfaces and client-facing features.',
    bullets: [
      'Developed responsive and reusable user interfaces using React.js, Tailwind CSS, and JavaScript, following modern frontend development practices.',
      'Integrated REST APIs, implemented client-side form validation, and optimized website responsiveness to improve user experience across devices.',
      'Collaborated with the development team to implement UI enhancements, fix bugs, and deliver production-ready features based on project requirements.',
    ],
    stack: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'REST APIs', 'Git'],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'Socket.IO'],
  },
  {
    category: 'Databases & ORM',
    items: ['MongoDB', 'PostgreSQL', 'Mongoose', 'Drizzle ORM'],
  },
  {
    category: 'Authentication & Security',
    items: ['JWT', 'Clerk', 'bcrypt', 'HTTP-only Cookies', 'Protected Routes'],
  },
  {
    category: 'AI Integration',
    items: ['Groq API', 'Gemini API'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Vite', 'Cloudinary', 'Render'],
  },
  {
    category: 'Core CS',
    items: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems'],
  },
];

export const EDUCATION = {
  institution: 'Hindustan College of Science and Technology',
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  period: 'October 2023 – July 2027',
  graduation: 'Expected Graduation: 2027',
};

export const CERTIFICATIONS = [
  {
    title: 'Frontend Development Internship Completion Certificate',
    issuer: 'TechZypher IT Solutions Pvt. Ltd.',
  },
  {
    title: 'AgentX: The AI Quiz',
    issuer: 'Builders Hub (Unstop)',
  },
];

export const BEYOND_CODE = [
  {
    number: '01',
    title: 'Learning by Building',
    description:
      'Whenever I encounter a new framework, protocol, or AI capability, I prefer building focused, working applications from scratch rather than staying in passive tutorials.',
    tags: ['Prototyping', 'Architecture', 'AI APIs'],
  },
  {
    number: '02',
    title: 'Systematic Problem Solving',
    description:
      'Regular Data Structures & Algorithms practice paired with methodical debugging—tracing auth middleware, socket event flows, and database state step by step.',
    tags: ['DSA', 'Debugging', 'System Flow'],
  },
  {
    number: '03',
    title: 'End-to-End Craft',
    description:
      'Bridging UI clarity with dependable backend architecture: clean component hierarchies, accessible interactions, RESTful contracts, and secure data persistence.',
    tags: ['Frontend', 'Backend', 'Deployment'],
  },
];
