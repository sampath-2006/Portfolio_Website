'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { OWNER_NAME, OWNER_GITHUB, OWNER_LINKEDIN, OWNER_EMAIL, SOCIAL_LINKS } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const roles = [
  'AI Engineer',
  'ML Developer',
  'GenAI Enthusiast',
  'Full Stack Developer',
];

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typing effect
  useEffect(() => {
    const text = roles[currentRole];
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      if (displayText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayText(text.slice(0, displayText.length + 1));
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30);
      } else {
        setCurrentRole((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentRole]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-40 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />
      </div>

      <motion.div
        className="container mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Content */}
        <motion.div className="space-y-8" variants={itemVariants}>
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-blue-400 font-medium text-lg flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />
              Welcome to my portfolio
            </p>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block text-foreground">Hi, I'm</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {OWNER_NAME}
              </span>
            </h1>

            {/* Typing Effect */}
            <div className="flex items-center gap-2 h-12">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                {displayText}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="ml-1 inline-block w-1 h-8 md:h-10 bg-blue-500"
                />
              </h2>
            </div>
          </div>

          {/* Description */}
          <motion.p
            className="text-lg text-muted max-w-md leading-relaxed"
            variants={itemVariants}
          >
            Passionate about building intelligent solutions using cutting-edge AI and machine
            learning technologies. Specializing in NLP, Computer Vision, and Generative AI.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="flex flex-wrap gap-4 pt-4" variants={itemVariants}>
            <Button
              variant="primary"
              size="lg"
              className="group"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get In Touch
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.open(OWNER_GITHUB, '_blank')}
            >
              View GitHub
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div className="flex gap-4 pt-4" variants={itemVariants}>
            {[
              { icon: Github, url: OWNER_GITHUB, label: 'GitHub' },
              { icon: Linkedin, url: OWNER_LINKEDIN, label: 'LinkedIn' },
              { icon: Mail, url: `mailto:${OWNER_EMAIL}`, label: 'Email' },
            ].map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/50 hover:shadow-glow transition-smooth"
                  whileHover={{ y: -5, scale: 1.1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  aria-label={social.label}
                >
                  <Icon size={24} />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Content - Image/Profile */}
        <motion.div
          className="relative h-96 md:h-full min-h-[500px]"
          variants={itemVariants}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Placeholder for profile image - you can replace with actual image */}
          <div className="relative h-full w-full rounded-2xl border-2 border-white/20 overflow-hidden bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center backdrop-blur-sm group">
            {/* Image would go here */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="relative text-center"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-dashed border-blue-400/50 flex items-center justify-center">
                <span className="text-2xl md:text-3xl">🚀</span>
              </div>
              <p className="mt-4 text-foreground/60 text-sm">AI Engineer</p>
            </motion.div>

            {/* Corner elements */}
            <motion.div
              className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500"
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-purple-500"
              animate={{ rotate: [360, 270, 180, 90, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
          </div>

          {/* Floating badges */}
          {['ML', 'AI', 'NLP', 'CV'].map((badge, i) => (
            <motion.div
              key={badge}
              className="absolute text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
              animate={{ rotate: 360, y: [0, -10, 0] }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{
                top: ['10%', '30%', '50%', '70%'][i],
                right: ['10%', '-5%', '10%', '-5%'][i],
              }}
            >
              {badge}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-center">
          <p className="text-muted text-sm mb-2">Scroll to explore</p>
          <div className="flex justify-center">
            <svg
              className="w-6 h-6 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
