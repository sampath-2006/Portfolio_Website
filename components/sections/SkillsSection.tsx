'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SKILL_CATEGORIES, SKILLS_DATA } from '@/lib/constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface Skill {
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'expert';
}

export function SkillsSection() {
  const groupedSkills = SKILL_CATEGORIES.map((category: SkillCategory) => ({
    ...category,
    skills: SKILLS_DATA.filter((skill: Skill) => skill.category === category.id),
  }));

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'intermediate':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'expert':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  return (
    <section id="skills" className="relative py-20 px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-40 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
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
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Technical proficiency across AI, machine learning, and full-stack development
          </p>
        </motion.div>

        {/* Skills by Category */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {groupedSkills.map((category: SkillCategory & { skills: Skill[] }, idx: number) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Card hover className="h-full flex flex-col">
                {/* Category Header */}
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-1">{category.name}</h3>
                <p className="text-xs text-muted mb-6 flex-1">{category.description}</p>

                {/* Skills in Category */}
                <div className="space-y-2 border-t border-white/10 pt-4">
                  {category.skills.map((skill: Skill, i: number) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start justify-between gap-2"
                    >
                      <span className="text-sm text-muted">{skill.name}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded whitespace-nowrap ${getLevelColor(skill.level)}`}>
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Proficiency Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card>
            <h3 className="text-2xl font-bold mb-8 text-foreground">Proficiency Overview</h3>

            <div className="space-y-8">
              {groupedSkills.map((category: SkillCategory & { skills: Skill[] }) => {
                const totalSkills = category.skills.length;
                const expertSkills = category.skills.filter((s: Skill) => s.level === 'expert').length;
                const proficiency = Math.round((expertSkills / totalSkills) * 100) || 0;

                return (
                  <div key={category.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="font-semibold text-foreground">{category.name}</span>
                      </div>
                      <span className="text-sm font-bold text-blue-400">{proficiency}%</span>
                    </div>
                    <motion.div
                      className="h-2 rounded-full bg-white/10 overflow-hidden"
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                      />
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-6 text-foreground">Certifications & Achievements</h3>
          <motion.grid
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { title: 'Machine Learning Specialization', issuer: 'Coursera' },
              { title: 'Deep Learning Specialization', issuer: 'Coursera' },
              { title: 'NLP with Transformers', issuer: 'Hugging Face' },
              { title: 'AWS Cloud Practitioner', issuer: 'Amazon' },
              { title: 'Full Stack Development', issuer: 'Multiple Platforms' },
              { title: 'Computer Vision Masterclass', issuer: 'OpenCV' },
            ].map((cert, i) => (
              <motion.div
                key={cert.title}
                variants={itemVariants}
                whileHover={{ x: 5 }}
              >
                <Card hover className="flex items-center gap-4">
                  <div className="text-3xl">🏆</div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{cert.title}</h4>
                    <p className="text-xs text-muted">{cert.issuer}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.grid>
        </motion.div>
      </div>
    </section>
  );
}
