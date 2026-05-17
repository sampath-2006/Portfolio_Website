'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ExternalLink, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  created_at: string;
  views: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/blogs?limit=6');
        const data = await response.json();

        if (data.success) {
          setBlogs(data.data || []);
        } else {
          setError('Failed to fetch blogs');
        }
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setError('Error fetching blogs');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Sample blogs for demo if API fails
  const sampleBlogs: BlogPost[] = [
    {
      id: '1',
      title: 'Getting Started with Transformers',
      slug: 'getting-started-with-transformers',
      excerpt: 'Learn the fundamentals of transformer models and how to use them for NLP tasks.',
      tags: ['NLP', 'Transformers', 'AI'],
      created_at: new Date().toISOString(),
      views: 150,
    },
    {
      id: '2',
      title: 'Computer Vision with YOLOv8',
      slug: 'computer-vision-yolov8',
      excerpt: 'A comprehensive guide to object detection using YOLOv8 and OpenCV.',
      tags: ['Computer Vision', 'YOLOv8', 'Deep Learning'],
      created_at: new Date().toISOString(),
      views: 200,
    },
    {
      id: '3',
      title: 'Deploying ML Models with FastAPI',
      slug: 'deploying-ml-models-fastapi',
      excerpt: 'Learn how to deploy machine learning models as REST APIs using FastAPI.',
      tags: ['FastAPI', 'Deployment', 'Backend'],
      created_at: new Date().toISOString(),
      views: 120,
    },
  ];

  const displayBlogs = blogs.length > 0 ? blogs : sampleBlogs;

  return (
    <section id="blog" className="relative py-20 px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute bottom-1/2 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Latest Articles
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Insights and articles about AI, machine learning, and software development
          </p>
        </motion.div>

        {/* Blogs Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-muted mt-4">Loading articles...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-muted">{error}</p>
          </div>
        ) : displayBlogs.length > 0 ? (
          <>
            <motion.grid
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {displayBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <Card hover className="h-full flex flex-col">
                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm text-muted mb-3">
                      <Calendar size={16} />
                      <span>{formatDate(blog.created_at)}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                      {blog.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-muted mb-4 line-clamp-3 flex-1">
                      {blog.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {blog.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {blog.tags && blog.tags.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{blog.tags.length - 2}
                        </Badge>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs text-muted">{blog.views} views</span>
                      <motion.button
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        <ExternalLink size={18} />
                      </motion.button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.grid>

            {/* View All Button */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Button variant="outline" size="lg" className="group">
                View All Articles
                <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted">No articles yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
