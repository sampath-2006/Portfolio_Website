'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export function ExperienceSection() {
  const experiences = [
    {
      company: 'Company Name',
      position: 'AI Engineer / ML Developer',
      duration: 'Jan 2024 - Present',
      current: true,
      description:
        'Leading development of AI-powered solutions, implementing machine learning models, and optimizing deployment pipelines.',
      achievements: [
        'Developed real-time object detection system using YOLOv8',
        'Improved model accuracy by 15% through feature engineering',
        'Deployed ML models on AWS with CI/CD pipeline',
      ],
      technologies: ['Python', 'PyTorch', 'AWS', 'Docker', 'FastAPI'],
    },
    {
      company: 'Previous Company',
      position: 'Junior Data Scientist',
      duration: 'Jun 2023 - Dec 2023',
      current: false,
      description: 'Worked on building predictive models and conducting data analysis for business insights.',
      achievements: [
        'Built sentiment analysis model using NLP techniques',
        'Created data dashboards for stakeholder reporting',
        'Automated data pipeline reducing manual work by 40%',
      ],
      technologies: ['Python', 'Scikit-learn', 'SQL', 'Tableau', 'Pandas'],
    },
    {
      company: 'Internship Company',
      position: 'ML Intern',
      duration: 'Jan 2023 - May 2023',
      current: false,
      description: 'Assisted in building and training machine learning models under mentorship.',
      achievements: [
        'Contributed to image classification project',
        'Participated in model evaluation and optimization',
        'Documented ML best practices and workflows',
      ],
      technologies: ['Python', 'TensorFlow', 'GitHub', 'Jupyter'],
    },
  ];

  return (
    <section id="experience" className="relative py-20 px-4">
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
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Experience & Journey
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Professional experience and career milestones
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              variants={itemVariants}
              className="mb-8 relative"
            >
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-4 top-20 w-1 h-24 bg-gradient-to-b from-blue-500 to-transparent" />
              )}

              <div className="flex gap-6">
                {/* Timeline dot */}
                <motion.div
                  className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    exp.current
                      ? 'border-blue-500 bg-blue-500/20'
                      : 'border-purple-500 bg-purple-500/20'
                  }`}
                  animate={exp.current ? { scale: [1, 1.2, 1] } : {}}
                  transition={exp.current ? { duration: 2, repeat: Infinity } : {}}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      exp.current ? 'bg-blue-500' : 'bg-purple-500'
                    }`}
                  />
                </motion.div>

                {/* Content */}
                <Card hover className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{exp.position}</h3>
                      <p className="text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    {exp.current && (
                      <Badge variant="primary">Current</Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted mb-3">{exp.duration}</p>
                  <p className="text-foreground mb-4">{exp.description}</p>

                  {/* Achievements */}
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-blue-400 mb-2">Key Achievements:</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted flex gap-2 before:content-['→'] before:text-blue-400"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
