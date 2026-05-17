'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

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
    transition: { duration: 0.8 },
  },
};

export function AboutSection() {
  const highlights = [
    {
      title: 'Machine Learning',
      description: 'Expert in supervised and unsupervised learning algorithms, feature engineering, and model optimization.',
      icon: '🧠',
    },
    {
      title: 'Deep Learning',
      description:
        'Proficient with PyTorch and TensorFlow for building neural networks and transformer models.',
      icon: '⚡',
    },
    {
      title: 'NLP & GenAI',
      description:
        'Specialized in natural language processing, LLMs, prompt engineering, and RAG systems.',
      icon: '🗣️',
    },
    {
      title: 'Computer Vision',
      description:
        'Experienced with image processing, object detection, and semantic segmentation tasks.',
      icon: '👁️',
    },
    {
      title: 'Full Stack Development',
      description:
        'Building responsive web applications with Next.js, React, TypeScript, and modern CSS frameworks.',
      icon: '💻',
    },
    {
      title: 'Cloud & Deployment',
      description:
        'Deploying applications on AWS, Vercel, and Docker with CI/CD pipelines.',
      icon: '☁️',
    },
  ];

  const education = [
    {
      institution: 'University Name',
      degree: 'Bachelor of Technology in Computer Science',
      field: 'Focus: AI & Machine Learning',
      year: '2020 - 2024',
    },
    {
      institution: 'Online Certifications',
      degree: 'Machine Learning Specialization',
      field: 'Andrew Ng - Coursera',
      year: '2023',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-4">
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
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Passionate about leveraging AI and machine learning to solve real-world problems
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Introduction */}
          <motion.div variants={itemVariants}>
            <Card>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Who Am I?</h3>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  I'm a full-stack AI engineer with a passion for building intelligent systems that
                  make a real impact. My journey in technology started with curiosity about how
                  machines learn, and it has evolved into expertise across multiple domains.
                </p>
                <p>
                  Currently, I focus on developing production-ready AI solutions, from data
                  preprocessing to model deployment. I believe in writing clean, maintainable code
                  and creating systems that are both powerful and user-friendly.
                </p>
                <p>
                  When I'm not coding, I explore emerging AI trends, contribute to open-source
                  projects, and help others in the community grow their technical skills.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Education */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Education</h3>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <span className="text-sm text-blue-400 font-medium">{edu.year}</span>
                  </div>
                  <p className="text-muted text-sm mb-1">{edu.institution}</p>
                  <p className="text-xs text-muted/70">{edu.field}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-8 text-foreground">What I Do Best</h3>
          <motion.grid
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {highlights.map((highlight, i) => (
              <motion.div
                key={highlight.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card hover className="h-full">
                  <div className="text-3xl mb-3">{highlight.icon}</div>
                  <h4 className="font-semibold text-foreground mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted leading-relaxed">{highlight.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.grid>
        </motion.div>

        {/* Interests */}
        <motion.div
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 rounded-xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold mb-4 text-foreground">Current Interests</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Large Language Models', icon: '🤖' },
              { name: 'Computer Vision', icon: '📸' },
              { name: 'Generative AI', icon: '✨' },
              { name: 'Natural Language Processing', icon: '📝' },
              { name: 'Prompt Engineering', icon: '💡' },
              { name: 'RAG Systems', icon: '🔗' },
              { name: 'Model Optimization', icon: '⚙️' },
              { name: 'ML Ops & Deployment', icon: '🚀' },
            ].map((interest) => (
              <motion.div
                key={interest.name}
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-smooth"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-2xl">{interest.icon}</span>
                <span className="text-xs text-center font-medium text-muted">{interest.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
