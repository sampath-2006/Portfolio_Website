/* Project Types */
export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  category: 'ml' | 'nlp' | 'cv' | 'full-stack' | 'genai';
  createdAt: Date;
}

/* Blog Types */
export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  image: string;
  tags: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
  views: number;
}

/* Contact Message Types */
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

/* Skill Types */
export interface Skill {
  id: string;
  name: string;
  category: 'ml' | 'dl' | 'nlp' | 'cv' | 'genai' | 'full-stack' | 'deployment';
  level: 'beginner' | 'intermediate' | 'expert';
  icon?: string;
}

/* Experience Types */
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: Date;
  endDate?: Date;
  description: string;
  technologies: string[];
  current: boolean;
}

/* Certification Types */
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: Date;
  credentialUrl?: string;
  credentialId?: string;
}

/* User Types */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

/* Chat Message Types */
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

/* API Response Types */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/* Form Types */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BlogFormData {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  tags: string[];
  published: boolean;
}

export interface ProjectFormData {
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  category: 'ml' | 'nlp' | 'cv' | 'full-stack' | 'genai';
}
