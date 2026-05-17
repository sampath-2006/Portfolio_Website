'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { FEATURED_PROJECTS } from '@/lib/constants';
import { ExternalLink, Github } from 'lucide-react';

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

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof FEATURED_PROJECTS)[0] | null>(null);
  const [filter, setFilter] = useState('all');

  const allProjects = FEATURED_PROJECTS;
  const categories = ['all', 'ml', 'nlp', 'cv', 'full-stack', 'genai'];

  const filteredProjects =
    filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0] }}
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
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Selection of projects showcasing expertise in AI, ML, and full-stack development
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth capitalize ${
                filter === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-foreground hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category === 'full-stack' ? 'Full Stack' : category === 'genai' ? 'GenAI' : category.toUpperCase()}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={filter}
        >
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
              >
                <Card
                  hover
                  className="h-full overflow-hidden cursor-pointer group flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden rounded-lg mb-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 flex items-center justify-center text-3xl"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      📊
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4"
                    >
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-smooth"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-smooth"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-muted mb-4 line-clamp-2 flex-1">
                      {project.shortDescription}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="primary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Category Badge */}
                    <Badge
                      variant="accent"
                      className="w-fit text-xs capitalize"
                    >
                      {project.category === 'full-stack' ? 'Full Stack' : project.category}
                    </Badge>
                  </div>

                  {/* View Details Button */}
                  <motion.button
                    className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/50 text-blue-300 font-medium text-sm hover:border-blue-500 transition-smooth"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    View Details
                  </motion.button>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted">No projects in this category.</p>
            </div>
          )}
        </motion.grid>

        {/* View All Projects Button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button variant="outline" size="lg" className="group">
            View All Projects
            <ExternalLink size={20} className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        size="lg"
      >
        {selectedProject && (
          <div className="space-y-6">
            {/* Project Image */}
            <div className="w-full h-64 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-5xl">
              📊
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-blue-400 mb-2">Description</h3>
              <p className="text-foreground leading-relaxed">{selectedProject.description}</p>
            </div>

            {/* Technologies */}
            <div>
              <h3 className="text-sm font-semibold text-blue-400 mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <Badge key={tech} variant="primary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Category & Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted mb-1">Category</p>
                <Badge variant="accent" className="capitalize">
                  {selectedProject.category === 'full-stack' ? 'Full Stack' : selectedProject.category}
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">Date</p>
                <p className="text-sm text-foreground">
                  {new Date(selectedProject.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-white/10">
              {selectedProject.github && (
                <Button
                  variant="secondary"
                  className="flex-1 group"
                  onClick={() => window.open(selectedProject.github, '_blank')}
                >
                  <Github size={18} />
                  GitHub
                </Button>
              )}
              {selectedProject.demo && (
                <Button
                  variant="primary"
                  className="flex-1 group"
                  onClick={() => window.open(selectedProject.demo, '_blank')}
                >
                  <ExternalLink size={18} />
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
