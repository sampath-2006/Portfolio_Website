-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  short_description VARCHAR(500),
  image VARCHAR(500),
  technologies JSONB,
  github VARCHAR(500),
  demo VARCHAR(500),
  featured BOOLEAN DEFAULT FALSE,
  published BOOLEAN DEFAULT TRUE,
  category VARCHAR(50) NOT NULL CHECK (category IN ('ml', 'nlp', 'cv', 'full-stack', 'genai')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  author VARCHAR(255),
  image VARCHAR(500),
  tags JSONB,
  published BOOLEAN DEFAULT FALSE,
  views INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact Messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('ml', 'dl', 'nlp', 'cv', 'genai', 'full-stack', 'deployment')),
  level VARCHAR(50) NOT NULL CHECK (level IN ('beginner', 'intermediate', 'expert')),
  icon VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Experiences table
CREATE TABLE IF NOT EXISTS experiences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company VARCHAR(255) NOT NULL,
  position VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  description TEXT,
  technologies JSONB,
  current BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Certifications table
CREATE TABLE IF NOT EXISTS certifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  issuer VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  credential_url VARCHAR(500),
  credential_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat Messages table
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  role VARCHAR(50) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_projects_published ON projects(published);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_blogs_published ON blogs(published);
CREATE INDEX idx_blogs_slug ON blogs(slug);
CREATE INDEX idx_contact_messages_read ON contact_messages(read);
CREATE INDEX idx_contact_messages_created ON contact_messages(created_at);
CREATE INDEX idx_skills_category ON skills(category);
CREATE INDEX idx_experiences_company ON experiences(company);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- RLS Policies - Allow public read for published content
CREATE POLICY "Allow public read on published projects"
  ON projects FOR SELECT
  TO public
  USING (published = true);

CREATE POLICY "Allow public read on published blogs"
  ON blogs FOR SELECT
  TO public
  USING (published = true);

CREATE POLICY "Allow public insert on contact messages"
  ON contact_messages FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public read on skills"
  ON skills FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read on experiences"
  ON experiences FOR SELECT
  TO public
  USING (true);

-- Create sample data
INSERT INTO projects (title, description, short_description, technologies, featured, category) VALUES
  (
    'Smart Surveillance System',
    'Real-time object detection and tracking system using YOLOv8 for intelligent surveillance applications. Features multi-object tracking, video streaming, and cloud storage integration.',
    'Real-time object detection with YOLOv8',
    '["YOLOv8", "OpenCV", "Python", "FastAPI", "React"]',
    true,
    'cv'
  ),
  (
    'Movie Review Sentiment Analysis',
    'NLP-based sentiment analysis system for movie reviews using transformer models. Implements BERT for accurate sentiment classification with 94% accuracy.',
    'Sentiment analysis with transformers',
    '["Transformers", "PyTorch", "NLP", "FastAPI", "Docker"]',
    true,
    'nlp'
  ),
  (
    'Hostel Management System',
    'Full-stack web application for managing hostel operations with real-time database. Includes room management, booking system, billing, and resident tracking.',
    'Complete hostel management platform',
    '["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL"]',
    true,
    'full-stack'
  );

INSERT INTO skills (name, category, level) VALUES
  ('Scikit-learn', 'ml', 'expert'),
  ('XGBoost', 'ml', 'expert'),
  ('PyTorch', 'dl', 'expert'),
  ('TensorFlow', 'dl', 'intermediate'),
  ('Transformers', 'nlp', 'expert'),
  ('BERT', 'nlp', 'expert'),
  ('OpenCV', 'cv', 'expert'),
  ('YOLOv8', 'cv', 'expert'),
  ('Next.js 15', 'full-stack', 'expert'),
  ('React', 'full-stack', 'expert'),
  ('TypeScript', 'full-stack', 'expert'),
  ('Tailwind CSS', 'full-stack', 'expert'),
  ('PostgreSQL', 'full-stack', 'intermediate'),
  ('Supabase', 'full-stack', 'expert'),
  ('Vercel', 'deployment', 'expert'),
  ('Docker', 'deployment', 'expert');
