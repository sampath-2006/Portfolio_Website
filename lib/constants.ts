/* Portfolio Owner Information */
export const OWNER_NAME = process.env.NEXT_PUBLIC_OWNER_NAME || 'Sampath Kumar';
export const OWNER_EMAIL = process.env.NEXT_PUBLIC_OWNER_EMAIL || 'sampath@example.com';
export const OWNER_GITHUB = process.env.NEXT_PUBLIC_OWNER_GITHUB || 'https://github.com/sampath-2006';
export const OWNER_LINKEDIN = process.env.NEXT_PUBLIC_OWNER_LINKEDIN || 'https://linkedin.com/in/sampath';
export const OWNER_TWITTER = process.env.NEXT_PUBLIC_OWNER_TWITTER || 'https://twitter.com/sampath';

/* Site Information */
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'AI Engineer Portfolio';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const SITE_DESCRIPTION = 'Full-Stack AI Engineer | ML Developer | GenAI Enthusiast | Building intelligent solutions';

/* Navigation Menu Items */
export const NAVIGATION_ITEMS = [
  { name: 'Home', href: '#hero', icon: 'Home' },
  { name: 'About', href: '#about', icon: 'User' },
  { name: 'Skills', href: '#skills', icon: 'Code' },
  { name: 'Projects', href: '#projects', icon: 'Briefcase' },
  { name: 'Experience', href: '#experience', icon: 'Award' },
  { name: 'Blog', href: '#blog', icon: 'BookOpen' },
  { name: 'Contact', href: '#contact', icon: 'Mail' },
];

/* Skill Categories */
export const SKILL_CATEGORIES = [
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    icon: 'Brain',
    description: 'Supervised & Unsupervised Learning',
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    icon: 'Network',
    description: 'Neural Networks & Transformers',
  },
  {
    id: 'nlp',
    name: 'NLP',
    icon: 'MessageSquare',
    description: 'Natural Language Processing',
  },
  {
    id: 'computer-vision',
    name: 'Computer Vision',
    icon: 'Eye',
    description: 'Image & Video Processing',
  },
  {
    id: 'genai',
    name: 'GenAI',
    icon: 'Sparkles',
    description: 'Generative AI & LLMs',
  },
  {
    id: 'full-stack',
    name: 'Full Stack',
    icon: 'Database',
    description: 'Frontend & Backend Development',
  },
  {
    id: 'deployment',
    name: 'Deployment',
    icon: 'Cloud',
    description: 'Cloud & DevOps',
  },
];

/* Featured Projects */
export const FEATURED_PROJECTS = [
  {
    id: '1',
    title: 'Smart Surveillance System',
    description:
      'Real-time object detection and tracking system using YOLOv8 for intelligent surveillance applications.',
    shortDescription: 'Real-time object detection with YOLOv8',
    image: '/images/projects/surveillance.jpg',
    technologies: ['YOLOv8', 'OpenCV', 'Python', 'FastAPI', 'React'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    featured: true,
    category: 'cv' as const,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: 'Movie Review Sentiment Analysis',
    description: 'NLP-based sentiment analysis system for movie reviews using transformer models.',
    shortDescription: 'Sentiment analysis with transformers',
    image: '/images/projects/sentiment.jpg',
    technologies: ['Transformers', 'PyTorch', 'NLP', 'FastAPI', 'Docker'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    featured: true,
    category: 'nlp' as const,
    createdAt: new Date('2024-02-10'),
  },
  {
    id: '3',
    title: 'Hostel Management System',
    description: 'Full-stack web application for managing hostel operations with real-time database.',
    shortDescription: 'Complete hostel management platform',
    image: '/images/projects/hostel.jpg',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PostgreSQL'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
    featured: true,
    category: 'full-stack' as const,
    createdAt: new Date('2024-03-05'),
  },
];

/* Skills Data */
export const SKILLS_DATA = [
  // Machine Learning
  { name: 'Scikit-learn', category: 'ml', level: 'expert' },
  { name: 'XGBoost', category: 'ml', level: 'expert' },
  { name: 'Feature Engineering', category: 'ml', level: 'expert' },
  { name: 'Statistical Analysis', category: 'ml', level: 'intermediate' },

  // Deep Learning
  { name: 'PyTorch', category: 'dl', level: 'expert' },
  { name: 'TensorFlow', category: 'dl', level: 'intermediate' },
  { name: 'Neural Networks', category: 'dl', level: 'expert' },
  { name: 'Transfer Learning', category: 'dl', level: 'expert' },

  // NLP
  { name: 'Transformers', category: 'nlp', level: 'expert' },
  { name: 'BERT', category: 'nlp', level: 'expert' },
  { name: 'Sentiment Analysis', category: 'nlp', level: 'expert' },
  { name: 'Text Classification', category: 'nlp', level: 'intermediate' },

  // Computer Vision
  { name: 'OpenCV', category: 'cv', level: 'expert' },
  { name: 'YOLOv8', category: 'cv', level: 'expert' },
  { name: 'Object Detection', category: 'cv', level: 'expert' },
  { name: 'Image Segmentation', category: 'cv', level: 'intermediate' },

  // GenAI
  { name: 'Large Language Models', category: 'genai', level: 'expert' },
  { name: 'Prompt Engineering', category: 'genai', level: 'expert' },
  { name: 'RAG Systems', category: 'genai', level: 'intermediate' },
  { name: 'Fine-tuning', category: 'genai', level: 'intermediate' },

  // Full Stack
  { name: 'Next.js 15', category: 'full-stack', level: 'expert' },
  { name: 'React', category: 'full-stack', level: 'expert' },
  { name: 'TypeScript', category: 'full-stack', level: 'expert' },
  { name: 'Tailwind CSS', category: 'full-stack', level: 'expert' },
  { name: 'PostgreSQL', category: 'full-stack', level: 'intermediate' },
  { name: 'Supabase', category: 'full-stack', level: 'expert' },

  // Deployment
  { name: 'Vercel', category: 'deployment', level: 'expert' },
  { name: 'Docker', category: 'deployment', level: 'expert' },
  { name: 'AWS', category: 'deployment', level: 'intermediate' },
  { name: 'CI/CD', category: 'deployment', level: 'intermediate' },
];

/* Social Links */
export const SOCIAL_LINKS = [
  { name: 'GitHub', url: OWNER_GITHUB, icon: 'Github' },
  { name: 'LinkedIn', url: OWNER_LINKEDIN, icon: 'Linkedin' },
  { name: 'Twitter', url: OWNER_TWITTER, icon: 'Twitter' },
  { name: 'Email', url: `mailto:${OWNER_EMAIL}`, icon: 'Mail' },
];

/* Animation Configuration */
export const ANIMATION_CONFIG = {
  duration: 0.3,
  delay: 0.1,
  stagger: 0.05,
  easing: [0.4, 0, 0.2, 1] as const,
};

/* Color Scheme */
export const COLORS = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  accent: '#06B6D4',
  background: '#0F172A',
  card: '#1E293B',
  text: '#F0F9FF',
  muted: '#64748B',
};

/* Toast Messages */
export const TOAST_MESSAGES = {
  success: {
    contactSubmitted: 'Message sent successfully! I will get back to you soon.',
    blogAdded: 'Blog post added successfully!',
    projectAdded: 'Project added successfully!',
    copied: 'Copied to clipboard!',
  },
  error: {
    contactFailed: 'Failed to send message. Please try again.',
    validationFailed: 'Please check all required fields.',
    networkError: 'Network error. Please check your connection.',
    unexpectedError: 'An unexpected error occurred.',
  },
  loading: {
    sending: 'Sending message...',
    loading: 'Loading...',
  },
};

/* Metadata */
export const METADATA = {
  title: `${OWNER_NAME} | AI Engineer Portfolio`,
  description: SITE_DESCRIPTION,
  keywords: ['AI Engineer', 'Machine Learning', 'NLP', 'Computer Vision', 'Portfolio'],
  author: OWNER_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
};

/* API Endpoints */
export const API_ENDPOINTS = {
  PROJECTS: '/api/projects',
  BLOGS: '/api/blogs',
  CONTACT: '/api/contact',
  CHAT: '/api/chat',
  AUTH: '/api/auth',
};
