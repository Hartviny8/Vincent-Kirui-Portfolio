import { Project, SkillCategory, Service, Experience, Certification, Testimonial, StatItem, TechItem } from '../types';

/*
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — generated from Vincent Kirui's CV.
 * ============================================================================
 *
 * Everything in this file comes directly from the CV. Nothing is inferred,
 * estimated or embellished.
 *
 * Rules when editing:
 *   1. If it isn't in the CV, it doesn't go here.
 *   2. Missing information is OMITTED, never filled with a placeholder.
 *      Optional fields left undefined cause the UI to hide that element.
 *   3. No proficiency percentages, no "years of experience", no invented
 *      metrics — the CV states none, so the portfolio shows none.
 *   4. `verifyUrl` must point at a real, checkable record. Never a homepage.
 *
 * ⚠️ NOT IN THE CV, so intentionally absent:
 *   - LinkedIn / X profiles  → those buttons stay hidden until you add URLs
 *   - Testimonials           → section stays hidden until a real one exists
 *   - Dates for Vintech Media→ period omitted; add it if you have it
 *   - Project screenshots    → the 3 existing cover images are reused across
 *                              the 6 in-development projects
 * ============================================================================
 */

export const PERSONAL_INFO = {
  name: 'Vincent Kirui',
  // Full CV headline.
  title: 'Software Developer | Full-Stack Web Developer | AI Solutions Developer | IT Support | Digital Solutions Specialist',
  // Shortened form for compact UI slots. A strict subset of the headline above.
  tagline: 'Software Developer & Full-Stack Web Developer',
  location: 'Nairobi, Kenya',
  locationTimezone: 'Africa/Nairobi',
  email: 'hartviny8@gmail.com',
  phone: '+254 758 471 445',
  whatsapp: '254758471445',
  github: 'https://github.com/Hartviny8',
  // ⚠️ Not in the CV. Buttons stay hidden until a real URL is supplied.
  linkedin: '',
  twitter: '',
  education: 'Diploma in Information Technology — KCA University',
  status: 'Completing Diploma in Information Technology (Expected November 2026)',
  // Real photograph supplied by Vincent. 1254x1254 square — displayed as-is,
  // unmodified, in a square frame so no cropping or distortion occurs.
  avatarUrl: '/images/vincent_kirui_profile.png',

  /**
   * Industrial Attachment availability — supplied directly by Vincent.
   * Defined ONCE here and referenced by the Hero, About, Contact, Footer,
   * Resume Modal and AI assistant so the wording can never drift between them.
   */
  attachment: 'Currently seeking a 3–4 month Industrial Attachment (September–December 2026) in Software Development, Full-Stack Development, AI Solutions, or IT Support.',
  /** Short form for compact badges. */
  attachmentShort: 'Seeking Industrial Attachment — Sept–Dec 2026',

  // CV → PROFESSIONAL SUMMARY (verbatim).
  bio: `Passionate Software Developer with hands-on experience designing, building, and deploying modern web applications and AI-assisted digital solutions. Currently completing a Diploma in Information Technology at KCA University, with practical expertise in full-stack development, RESTful APIs, responsive web design, database systems, cloud deployment, and workflow automation. Designed and deployed TuHire, an AI-assisted recruitment workflow platform, while actively developing innovative SaaS solutions across education, enterprise ICT support, agriculture, recruitment, and digital trust. Adept at leveraging modern AI technologies responsibly to accelerate software development, technical documentation, debugging, automation, and creative production while maintaining sound software engineering practices. Eager to contribute technical skills, curiosity, and a problem-solving mindset within a collaborative development team.`,

  goals: `Eager to contribute technical skills, curiosity, and a problem-solving mindset within a collaborative development team.`,

  // CV → headline roles.
  animatedTitles: [
    'Software Developer',
    'Full-Stack Web Developer',
    'AI Solutions Developer',
    'IT Support',
    'Digital Solutions Specialist'
  ],

  languages: ['English — Fluent', 'Kiswahili — Fluent'],

  // CV → CORE COMPETENCIES (17).
  coreCompetencies: [
    'Full-Stack Web Development',
    'Frontend Development',
    'Backend API Development',
    'Responsive Web Design',
    'Database Design & Management',
    'REST API Development',
    'Software Testing & Debugging',
    'UI/UX Fundamentals',
    'AI-Assisted Software Development',
    'Workflow Automation',
    'Technical Documentation',
    'Git Version Control',
    'Cloud Deployment',
    'IT Support',
    'Digital Solutions',
    'Graphic Design',
    'Social Media Management'
  ],

  // CV → CORE STRENGTHS (9).
  coreStrengths: [
    'Problem Solving',
    'Analytical Thinking',
    'Attention to Detail',
    'Team Collaboration',
    'Leadership',
    'Adaptability',
    'Time Management',
    'Continuous Learning',
    'Professional Communication'
  ],

  // CV → PROFESSIONAL INTERESTS (9).
  interests: [
    'Artificial Intelligence Applications',
    'Software Engineering',
    'Cloud Technologies',
    'Workflow Automation',
    'Recruitment Technology',
    'Educational Technology',
    'Open-Source Software',
    'Faith-Based Digital Innovation',
    'Digital Transformation in Africa'
  ],

  // CV → AI DEVELOPMENT & PRODUCTIVITY (intro line + applications).
  aiSummary: `Experienced in integrating AI responsibly throughout the software development lifecycle to improve productivity, code quality, documentation, automation, design, and research.`,
  aiApplications: [
    'Software Development',
    'Debugging',
    'Technical Documentation',
    'Workflow Automation',
    'Rapid Prototyping',
    'Prompt Engineering',
    'Graphic Design',
    'Video Editing',
    'Research',
    'Content Creation'
  ],

  references: 'Available upon request.'
};

/**
 * CV → FEATURED PROJECTS + Ongoing Software Projects.
 *
 * TuHire is the only project the CV presents as deployed with public links.
 * The remaining six are listed under "Ongoing Software Projects" and are
 * therefore marked "In Development" with no demo or repository buttons.
 */
export const PROJECTS: Project[] = [
  {
    id: 'tuhire',
    title: 'TuHire',
    tagline: 'AI-Assisted Recruitment Workflow Management System',
    description: 'Designed and deployed an AI-assisted recruitment workflow platform that streamlines candidate applications, employer recruitment, role-based access control, interview management, applicant tracking, and recruitment workflows through a scalable multi-user architecture.',
    category: 'Recruitment Technology',
    image: '/images/project_tuhire_landing.png',
    /*
     * ⚠️ The TuHire "Candidates" screenshot is deliberately NOT included here.
     * It displays real names, email addresses and phone numbers belonging to
     * third parties. Publishing it would expose their personal data without
     * consent. Redact those columns (or reseed with fake data) before adding.
     */
    gallery: [
      { src: '/images/project_tuhire_dashboard.png', caption: 'Recruitment dashboard with pipeline stage breakdown' },
      { src: '/images/project_tuhire_jobs.png', caption: 'Job postings management with status and department filters' },
      { src: '/images/project_tuhire_analytics.png', caption: 'Analytics and reporting across the recruitment funnel' }
    ],
    status: 'Live',
    techStack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase', 'Vercel', 'GitHub'],
    // CV → "Key Contributions".
    features: [
      'Built responsive React interfaces',
      'Designed RESTful APIs using FastAPI',
      'Integrated PostgreSQL and Supabase',
      'Implemented secure authentication',
      'Configured role-based permissions',
      'Deployed production environment using Vercel',
      'Produced complete technical documentation and project dissertation'
    ],
    highlights: ['KCA University Capstone Project'],
    demoUrl: 'https://tu-hire.vercel.app/',
    githubUrl: 'https://github.com/Hartviny8/TuHire'
  },
  {
    id: 'postyourportfolio',
    title: 'PostYourPortfolio',
    tagline: 'Living portfolios & AI-powered talent discovery',
    description: 'Global professional ecosystem for living portfolios, proof-of-work timelines, AI-powered talent discovery, and bias-aware recruitment.',
    category: 'Recruitment Technology',
    image: '/images/project_postyourportfolio.png',
    imageNote: 'Interface shown with sample data.',
    status: 'In Development',
    techStack: []
  },
  {
    id: 'eduos-chatspark',
    title: 'EduOS (Chat Spark)',
    tagline: 'AI-powered School & Learning Management System',
    description: 'Commercial AI-powered School Management & Learning Management System featuring SIS, LMS, AI Education Assistant, attendance, finance, examinations, and analytics.',
    category: 'Educational Technology',
    image: '/images/project_eduos.png',
    imageNote: 'Interface shown with sample data. The school, staff and figures are placeholders.',
    status: 'In Development',
    techStack: []
  },
  {
    id: 'intellidesk-ai',
    title: 'IntelliDesk AI',
    tagline: 'Enterprise ICT Support & Service Management Platform',
    description: 'Enterprise ICT Support and Service Management Platform for educational institutions and businesses.',
    category: 'Enterprise ICT',
    image: '/images/project_intellidesk_ai.png',
    imageNote: 'Interface shown with sample data. The institution and staff shown are placeholders, not a deployment.',
    status: 'In Development',
    techStack: []
  },
  {
    id: 'hakiki-ai',
    title: 'Hakiki AI',
    tagline: 'Digital trust & content verification',
    description: 'Enterprise digital trust platform for document, media, and content verification using AI-assisted authenticity analysis.',
    category: 'Digital Trust',
    image: '/images/project_hakiki_ai.png',
    imageNote: 'Interface shown with sample data. The organisation, users and figures are placeholders, not a real deployment.',
    status: 'In Development',
    techStack: []
  },
  {
    id: 'catholic-connect-ai',
    title: 'Catholic Connect AI',
    tagline: 'AI-powered Catholic community ecosystem',
    description: 'AI-powered Catholic ecosystem supporting prayer, learning, parish communication, and community engagement.',
    category: 'Community Platforms',
    image: '/images/project_catholic_connect.png',
    imageNote: 'Interface shown with sample data.',
    status: 'In Development',
    techStack: []
  },
  {
    id: 'smart-agri-advisor',
    title: 'Smart Agri-Advisor Africa',
    tagline: 'Agricultural AI for African farmers',
    description: 'Agricultural AI platform delivering crop disease detection, intelligent farming recommendations, and market insights for African farmers.',
    category: 'Agricultural Technology',
    image: '/images/project_smart_agri_advisor.png',
    imageNote: 'Interface shown with sample data.',
    status: 'In Development',
    techStack: []
  },
  {
    // ⚠️ NOT IN THE CV — added from a screenshot you supplied.
    // Description below is taken only from what is visible on that screen.
    // Confirm the tech stack and whether it should stay listed.
    id: 'neon-defender',
    title: 'Neon Defender',
    tagline: 'Retro cyber-fighter space shooter',
    description: 'A browser-based arcade space shooter with a retro neon interface, featuring mission launch, an upgrade hangar, and a persistent high-score record.',
    category: 'Games',
    image: '/images/project_neon_defender.png',
    status: 'In Development',
    techStack: []
  }
];

/**
 * CV → TECHNICAL SKILLS + AI DEVELOPMENT & PRODUCTIVITY.
 * Listed exactly as the CV groups them. The CV states no proficiency levels,
 * so none are shown.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
      { name: 'Responsive Web Design' },
      { name: 'shadcn/ui' },
      { name: 'UI/UX Fundamentals' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    skills: [
      { name: 'Python' },
      { name: 'FastAPI' },
      { name: 'SQLAlchemy' },
      { name: 'REST API Development' },
      { name: 'Authentication & Authorization' },
      { name: 'Role-Based Access Control' },
      { name: 'Multi-Tenant Architecture' }
    ]
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'Supabase' },
      { name: 'SQL' },
      { name: 'Relational Database Design' },
      { name: 'Data Modelling' },
      { name: 'Query Optimisation' }
    ]
  },
  {
    id: 'deployment',
    name: 'Deployment & DevOps',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'CI/CD Fundamentals' },
      { name: 'Environment Configuration' },
      { name: 'Production Debugging' }
    ]
  },
  {
    id: 'tools',
    name: 'Development Tools',
    skills: [
      { name: 'Visual Studio Code' },
      { name: 'Postman' },
      { name: 'Figma' },
      { name: 'Chrome DevTools' },
      { name: 'Manual QA Testing' },
      { name: 'Technical Documentation' }
    ]
  },
  {
    id: 'ai-productivity',
    name: 'AI Development & Productivity',
    description: PERSONAL_INFO.aiSummary,
    skills: [
      { name: 'Claude AI' },
      { name: 'Claude Code' },
      { name: 'ChatGPT' },
      { name: 'GPT Image Creator' },
      { name: 'Google AI Studio' },
      { name: 'Gemini AI' },
      { name: 'Kimi AI' },
      { name: 'Genspark AI' },
      { name: 'GitHub Copilot' },
      { name: 'Cursor AI' },
      { name: 'Canva AI' },
      { name: 'NanoBanana' },
      { name: 'Perplexity AI' }
    ]
  }
];

/**
 * CV → DIGITAL & ONLINE SERVICES (all 16 items, grouped).
 * `features` lists the CV's own service names verbatim.
 */
export const SERVICES: Service[] = [
  {
    id: 'web-development',
    title: 'Website Development',
    shortDesc: 'Business websites, portfolio websites, and landing pages built as responsive web applications.',
    fullDesc: 'Design, development, and deployment of responsive websites, landing pages, and web applications for individuals and small organisations, built with React, FastAPI, PostgreSQL, and Supabase.',
    icon: 'Code',
    features: ['Website Development', 'Business Websites', 'Portfolio Websites', 'Landing Pages'],
    techUsed: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Supabase']
  },
  {
    id: 'ai-workflow-automation',
    title: 'AI Workflow Automation',
    shortDesc: 'AI-assisted workflows that improve productivity and automate repetitive tasks.',
    fullDesc: 'Development of AI-assisted workflows that improve productivity and automate repetitive tasks, applying AI responsibly across software development, debugging, documentation, rapid prototyping, and prompt engineering.',
    icon: 'Bot',
    features: ['AI Workflow Automation', 'Rapid Prototyping', 'Prompt Engineering', 'Research'],
    techUsed: ['Claude AI', 'ChatGPT', 'Google AI Studio', 'Gemini AI', 'GitHub Copilot', 'Cursor AI']
  },
  {
    id: 'deployment-it-support',
    title: 'Deployment & IT Support',
    shortDesc: 'Domain and hosting guidance, GitHub setup, Vercel deployment, and remote technical support.',
    fullDesc: 'Remote IT support, software installation guidance, troubleshooting, and technical consultation, including domain and hosting guidance, GitHub repository setup, and production deployment to Vercel.',
    icon: 'Briefcase',
    features: ['Domain & Hosting Guidance', 'GitHub Setup', 'Vercel Deployment', 'Remote Technical Support', 'IT Consultation'],
    techUsed: ['Git', 'GitHub', 'Vercel', 'Render', 'Postman', 'Chrome DevTools']
  },
  {
    id: 'documents-cv',
    title: 'CV & Document Design',
    shortDesc: 'ATS-optimised CVs, presentations, and technical documentation.',
    fullDesc: 'Design of ATS-optimised CVs, presentations, and digital branding assets, alongside technical documentation and user guides produced for software projects.',
    icon: 'Sparkles',
    features: ['ATS Resume Design', 'CV Optimisation', 'Technical Documentation', 'Presentation Design'],
    techUsed: ['Canva AI', 'Figma', 'GPT Image Creator']
  },
  {
    id: 'graphic-digital-content',
    title: 'Graphic Design & Digital Content',
    shortDesc: 'Promotional graphics, marketing materials, and multimedia content for online platforms.',
    fullDesc: 'Promotional graphics designed using Canva and AI-powered creative tools, marketing materials, event posters, and digital campaigns, plus video editing and multimedia content for online platforms.',
    icon: 'Lightbulb',
    features: ['Graphic Design', 'Canva Design', 'Video Editing', 'Content Creation'],
    techUsed: ['Canva AI', 'GPT Image Creator', 'NanoBanana']
  }
];

/** CV → PROFESSIONAL EXPERIENCE, EDUCATION, and VOLUNTEER EXPERIENCE. */
export const EXPERIENCES: Experience[] = [
  {
    id: 'freelance-developer',
    period: 'December 2023 – Present',
    role: 'Freelance Software Developer & Digital Solutions Provider',
    companyOrOrg: 'Freelance',
    location: 'Nairobi, Kenya',
    description: 'Design, develop, and deploy responsive websites, landing pages, and web applications for individuals and small organisations.',
    achievements: [
      'Build full-stack solutions using React, FastAPI, PostgreSQL, and Supabase',
      'Deploy production-ready applications using GitHub and Vercel',
      'Design ATS-optimised CVs, presentations, and digital branding assets',
      'Develop AI-assisted workflows that improve productivity and automate repetitive tasks',
      'Provide remote IT support, software installation guidance, troubleshooting, and technical consultation',
      'Produce technical documentation and user guides for software projects'
    ],
    skills: ['React', 'FastAPI', 'PostgreSQL', 'Supabase', 'GitHub', 'Vercel', 'IT Support'],
    type: 'freelance'
  },
  {
    id: 'uber-ai-solutions',
    period: '2025 – 2026',
    role: 'AI Data & Quality Contributor (Remote)',
    companyOrOrg: 'Uber AI Solutions',
    location: 'California, USA',
    description: 'Contribute to structured AI data quality and evaluation workflows supporting machine learning systems.',
    achievements: [
      'Perform accuracy-focused annotation and evaluation tasks while following detailed quality standards',
      'Demonstrate consistency, attention to detail, and adherence to platform guidelines within remote AI operations'
    ],
    skills: ['AI Data Quality', 'Annotation', 'Evaluation Workflows'],
    type: 'remote'
  },
  {
    id: 'vintech-media',
    // ⚠️ The CV states no dates or location for this role — both omitted.
    role: 'Social Media & Digital Content Manager',
    companyOrOrg: 'Vintech Media',
    description: 'Manage digital content across TikTok, Facebook, Instagram, and YouTube.',
    achievements: [
      'Design promotional graphics using Canva and AI-powered creative tools',
      'Produce marketing materials, event posters, and digital campaigns',
      'Support brand awareness through consistent visual identity and audience engagement',
      'Edit promotional videos and create multimedia content for online platforms'
    ],
    skills: ['Canva AI', 'Graphic Design', 'Video Editing', 'Social Media Management'],
    type: 'freelance'
  },
  {
    id: 'kca-university',
    period: 'January 2025 – Expected Graduation: November 2026',
    role: 'Diploma in Information Technology',
    companyOrOrg: 'KCA University — Department of Digital Technologies and Analytics / School of Technology',
    location: 'Nairobi, Kenya',
    description: 'Relevant coursework: Systems Analysis & Design, Database Systems, Programming Fundamentals, Web Application Development, Networking, and IT Project Management.',
    achievements: [
      'Capstone Project: TuHire — AI-Assisted Multi-Tenant Recruitment Workflow Management System',
      'Completed with a comprehensive technical dissertation and user documentation'
    ],
    skills: ['Systems Analysis & Design', 'Database Systems', 'Programming Fundamentals', 'Web Application Development', 'Networking', 'IT Project Management'],
    type: 'education'
  },
  {
    id: 'aosk-slyi',
    period: '2024 – 2026',
    role: 'Youth Champion — Mental Health / Human Trafficking / Drugs and Substance Abuse Ambassador',
    companyOrOrg: 'Association of Sisterhoods of Kenya (AOSK–SLYI)',
    description: 'Supported youth leadership and empowerment initiatives.',
    achievements: [
      'Participated in technology-driven awareness campaigns',
      'Assisted in digital communication and community outreach activities',
      'Received a Certificate of Participation in recognition of service'
    ],
    skills: ['Youth Leadership', 'Digital Communication', 'Community Outreach'],
    type: 'volunteer'
  }
];

/**
 * CV → EDUCATION + the one certificate the CV mentions (AOSK Certificate of
 * Participation) + the capstone project. No credential IDs are shown because
 * the CV states none.
 */
export const CERTIFICATIONS: Certification[] = [
  {
    id: 'edu-kca-diploma',
    title: 'Diploma in Information Technology (In Progress)',
    issuer: 'KCA University — Department of Digital Technologies and Analytics / School of Technology',
    date: 'January 2025 – Expected November 2026',
    icon: 'GraduationCap',
    skills: ['Systems Analysis & Design', 'Database Systems', 'Programming Fundamentals', 'Web Application Development', 'Networking', 'IT Project Management']
  },
  {
    id: 'cert-aosk-participation',
    title: 'Certificate of Participation — Youth Champion',
    issuer: 'Association of Sisterhoods of Kenya (AOSK–SLYI)',
    date: '2024 – 2026',
    icon: 'Award',
    skills: ['Youth Leadership', 'Digital Communication', 'Community Outreach']
  },
  {
    id: 'capstone-tuhire',
    title: 'Capstone Project & Technical Dissertation — TuHire',
    issuer: 'KCA University — Department of Digital Technologies and Analytics',
    date: '2025 – 2026',
    verifyUrl: 'https://tu-hire.vercel.app/',
    icon: 'Code',
    skills: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase', 'Vercel']
  }
];

/**
 * ⚠️ Intentionally empty — the CV contains no testimonials.
 * The Testimonials section hides itself entirely while this array is empty.
 */
export const TESTIMONIALS: Testimonial[] = [];

/**
 * Every figure is COUNTED from data shown elsewhere on this page, so a visitor
 * can verify it by scrolling. The CV states no metrics, so none are invented.
 */
export const STATS: StatItem[] = [
  {
    id: 'stat-projects',
    label: 'Projects',
    value: PROJECTS.length,
    suffix: '',
    description: `${PROJECTS.filter((p) => p.status === 'Live').length} deployed, ${PROJECTS.filter((p) => p.status === 'In Development').length} in development`,
    icon: 'FolderCheck'
  },
  {
    id: 'stat-skills',
    label: 'Technical Skills',
    value: SKILL_CATEGORIES.reduce((total, cat) => total + cat.skills.length, 0),
    suffix: '',
    description: 'Listed across six categories in the CV',
    icon: 'Cpu'
  },
  {
    id: 'stat-roles',
    label: 'Professional Roles',
    value: EXPERIENCES.filter((e) => e.type === 'freelance' || e.type === 'remote').length,
    suffix: '',
    description: 'Freelance development, remote AI contribution, digital media',
    icon: 'Users'
  },
  {
    id: 'stat-services',
    label: 'Services Offered',
    value: SERVICES.length,
    suffix: '',
    description: 'Development, automation, deployment, design and support',
    icon: 'Sparkles'
  }
];

/**
 * A compact visual summary of the CV's technical skills.
 * `useCase` values are Core Competencies quoted directly from the CV.
 */
export const TECH_GRID: TechItem[] = [
  { name: 'React', category: 'Frontend', icon: 'Code', useCase: 'Frontend Development' },
  { name: 'Next.js', category: 'Frontend', icon: 'Layers', useCase: 'Full-Stack Web Development' },
  { name: 'TypeScript', category: 'Frontend', icon: 'FileCode', useCase: 'Frontend Development' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'Palette', useCase: 'Responsive Web Design' },
  { name: 'Python', category: 'Backend', icon: 'Terminal', useCase: 'Backend API Development' },
  { name: 'FastAPI', category: 'Backend', icon: 'Zap', useCase: 'REST API Development' },
  { name: 'PostgreSQL', category: 'Databases', icon: 'Database', useCase: 'Database Design & Management' },
  { name: 'Supabase', category: 'Databases', icon: 'Layers', useCase: 'Database Design & Management' },
  { name: 'Git & GitHub', category: 'Deployment', icon: 'GitBranch', useCase: 'Git Version Control' },
  { name: 'Vercel', category: 'Deployment', icon: 'Zap', useCase: 'Cloud Deployment' },
  { name: 'Claude AI & Gemini', category: 'AI Tools', icon: 'Sparkles', useCase: 'AI-Assisted Software Development' },
  { name: 'Figma & Postman', category: 'Tools', icon: 'Settings', useCase: 'UI/UX Fundamentals' }
];

/** CV data used by the Resume/CV modal. */
export const CV_DATA = {
  summary: PERSONAL_INFO.bio,
  coreCompetencies: PERSONAL_INFO.coreCompetencies,
  coreStrengths: PERSONAL_INFO.coreStrengths,
  interests: PERSONAL_INFO.interests,
  languages: PERSONAL_INFO.languages,
  references: PERSONAL_INFO.references,
  education: {
    institution: 'KCA University',
    department: 'Department of Digital Technologies and Analytics / School of Technology',
    degree: 'Diploma in Information Technology',
    period: 'January 2025 – Expected Graduation: November 2026',
    coursework: [
      'Systems Analysis & Design',
      'Database Systems',
      'Programming Fundamentals',
      'Web Application Development',
      'Networking',
      'IT Project Management'
    ],
    capstone: 'TuHire — AI-Assisted Multi-Tenant Recruitment Workflow Management System. Completed with a comprehensive technical dissertation and user documentation.'
  }
};
