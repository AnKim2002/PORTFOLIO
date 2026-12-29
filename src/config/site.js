// SINGLE SOURCE OF TRUTH for owner identity, contact, appearance, section toggles.
// UI code must import from here. Never hard-code these values in index.html/app.js.
export const SITE = {
  referenceWebsite: 'https://touquirakhtar.com/',
  websiteUrl: 'https://ankim2002.github.io/PORTFOLIO/',
  identity: {
    fullName: 'Ankit Maurya',
    displayName: 'ANKIT MAURYA',
    profession: 'Data Analyst',
    roleLine2: 'Business Intelligence & Process Automation',
    location: 'Andheri, Mumbai, Maharashtra',
    availability: 'Mumbai, MH',
    headline: 'Transforming Complex Datasets into Strategic Decisions',
    intro: 'Analytical and detail-oriented Data Analyst with 4+ years of experience in data analytics, business intelligence, and process automation.',
    about: 'Analytical and detail-oriented Data Analyst Associate with 4+ years of experience in data analytics, business intelligence, and process automation. Proven track record in translating complex datasets (2M+ rows) into actionable insights to support strategic decision-making. Expert in SQL, Python, Power BI, and Excel VBA with a strong focus on data integrity, stakeholder management, and operational efficiency in fast-paced environments.',
    portrait: './profile.jpg',
    resume: '',
    favicon: './favicon.png',
  },
  contact: {
    email: 'ankitmaurya078@gmail.com',
    phone: '+91-8169917608',
    whatsapp: '918169917608',
    instagram: '',
    youtube: '',
    linkedin: '',
    github: 'https://github.com/AnKim2002',
    behance: '',
    dribbble: '',
    otherLinks: [],
  },
  appearance: {
    style: 'cinematic minimal, premium, editorial, refined typography',
    theme: 'dark',
    background: '#090909',
    text: '#f2efeb',
    accent: '#e32b3c',
    muted: '#a09c9a',
    displayFont: 'Anton',
    bodyFont: 'Manrope',
    accentFont: 'Caveat',
    animationIntensity: 'balanced',
    language: 'English',
  },
  preferences: {
    showAwards: false,
    showEducation: true,
    showExperience: true,
    showBeforeAfter: false,
    showClientLogos: false,
    showTestimonials: false,
    showContactForm: true,
    showDownloadResume: false,
    showProjectArchive: true,
    swarmAutoStart: 'once', // 'once' | 'always' | 'never' — auto-play the swarm spectacle
  },
  motionStorageKey: 'ankit-portfolio-motion', // site-specific persistence key
  swarmSeenKey: 'ankit-portfolio-swarm-seen', // first-visit autostart marker
};

export const EASE = [0.22, 1, 0.36, 1]; // shared motion ease (spec §5)
