"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, X, ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Button } from '../../components/ui/button';
import SectionHeading from './SectionHeading';
import { toast } from 'sonner';

const EMAILJS_SERVICE_ID  = 'service_q28iyv5';
const EMAILJS_TEMPLATE_ID = 'template_npi4r07';
const EMAILJS_PUBLIC_KEY  = 'AHhoPXuyeW9qrvApg';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const socials = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/Okorite25', handle: '@Okorite25' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/okorite-david-west-georgina-65845a413', handle: 'David-West Okorite Georgina' },
  { icon: X, label: 'X', href: 'https://x.com/dev_biggeorgina?s=11', handle: '@Dev_BigGeorgina' },
  { icon: Mail, label: 'Email', href: 'mailto:davidwestokorite2@gmail.com', handle: 'davidwestokorite2@gmail.com' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: 'davidwestokorite2@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      );
      toast.success('Message sent! I will get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast.error('Failed to send message. Please try again or email me directly.');
    } finally {
      setSending(false);
    }
  };

  return (
   <section id="contact" className="relative py-12 md:py-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-lilac-deep/8 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="CONTACT"
          subtitle="Let's create something amazing together"
          align="center"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 md:p-10 space-y-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="bg-muted/50 border-border/50 focus:border-lilac/50 text-foreground placeholder:text-muted-foreground/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="bg-muted/50 border-border/50 focus:border-lilac/50 text-foreground placeholder:text-muted-foreground/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Message</label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="bg-muted/50 border-border/50 focus:border-purple-500/50 text-foreground placeholder:text-muted-foreground/50 resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full py-6 bg-lilac text-plum font-semibold hover:bg-purple-500/50 transition-all duration-300 rounded-xl text-base"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-plum/30 border-t-plum rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={18} />
                    Send Message
                  </span>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Let's Connect</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                Feel free to reach out through any of these channels.
              </p>
            </div>
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass rounded-xl p-5 flex items-center justify-between group border border-purple-400/20 hover:border-purple-400/50 hover:purple-glow transition-all duration-500 w-full"
              >
                <div className="flex items-center gap-4 pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                    <social.icon size={20} className="text-purple-500" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground group-hover:text-purple-500 transition-colors duration-300">
                      {social.label}
                    </p>
                    <p className="text-muted-foreground text-sm">{social.handle}</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-purple-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 pointer-events-none" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}