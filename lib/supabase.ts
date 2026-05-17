import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for server-side operations
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Database operations
export const db = {
  // Projects
  projects: {
    async getAll() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });
      return { data, error };
    },
    async getFeatured() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('featured', true)
        .eq('published', true)
        .limit(3);
      return { data, error };
    },
    async getById(id: string) {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();
      return { data, error };
    },
  },

  // Blogs
  blogs: {
    async getAll() {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });
      return { data, error };
    },
    async getBySlug(slug: string) {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single();
      return { data, error };
    },
    async getRecent(limit: number = 5) {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(limit);
      return { data, error };
    },
  },

  // Contact Messages
  contactMessages: {
    async create(message: {
      name: string;
      email: string;
      subject: string;
      message: string;
    }) {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([{ ...message, read: false }])
        .select();
      return { data, error };
    },
  },

  // Skills
  skills: {
    async getAll() {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('category');
      return { data, error };
    },
    async getByCategory(category: string) {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .eq('category', category);
      return { data, error };
    },
  },

  // Experiences
  experiences: {
    async getAll() {
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .order('start_date', { ascending: false });
      return { data, error };
    },
  },

  // Certifications
  certifications: {
    async getAll() {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('date', { ascending: false });
      return { data, error };
    },
  },
};
