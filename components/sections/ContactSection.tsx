'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { OWNER_EMAIL, SOCIAL_LINKS } from '@/lib/constants';
import toast, { Toaster } from 'react-hot-toast';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        toast.error(data.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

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

  return (
    <section id="contact" className="relative py-20 px-4">
      <Toaster position="top-right" />

      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0] }}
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
              Let's Connect
            </span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </motion.div>

        <motion.grid
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h3>

            {/* Email */}
            <Card hover>
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
                  <Mail size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <a
                    href={`mailto:${OWNER_EMAIL}`}
                    className="text-muted hover:text-blue-400 transition-colors"
                  >
                    {OWNER_EMAIL}
                  </a>
                </div>
              </div>
            </Card>

            {/* Phone */}
            <Card hover>
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
                  <Phone size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                  <p className="text-muted">Available upon request</p>
                </div>
              </div>
            </Card>

            {/* Location */}
            <Card hover>
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400">
                  <MapPin size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">Location</h4>
                  <p className="text-muted">India (Open to Remote)</p>
                </div>
              </div>
            </Card>

            {/* Social Links */}
            <div className="pt-6 border-t border-white/10">
              <h4 className="font-semibold text-foreground mb-4">Follow Me</h4>
              <div className="grid grid-cols-3 gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center p-3 rounded-lg bg-white/5 hover:bg-blue-500/10 border border-white/10 hover:border-blue-500/50 transition-smooth"
                    title={link.name}
                  >
                    <span className="text-lg">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            variants={itemVariants}
          >
            <Card>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <Input
                  label="Name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  disabled={isLoading}
                />

                {/* Email */}
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  disabled={isLoading}
                />

                {/* Subject */}
                <Input
                  label="Subject"
                  name="subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  error={errors.subject}
                  disabled={isLoading}
                />

                {/* Message */}
                <Textarea
                  label="Message"
                  name="message"
                  placeholder="Your message here... (minimum 10 characters)"
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  disabled={isLoading}
                  rows={5}
                />

                {/* Submit Button */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isLoading}
                    disabled={isLoading}
                    className="group"
                  >
                    <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </Button>
                </motion.div>

                {/* Form Info */}
                <p className="text-xs text-muted text-center">
                  I'll get back to you as soon as possible. Usually within 24 hours.
                </p>
              </form>
            </Card>
          </motion.div>
        </motion.grid>
      </div>
    </section>
  );
}
