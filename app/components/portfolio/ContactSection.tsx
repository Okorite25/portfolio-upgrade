"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, ArrowUpRight } from 'lucide-react';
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
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={{ pointerEvents: 'none' }}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={{ pointerEvents: 'none' }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={{ pointerEvents: 'none' }}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socials = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com/Okorite25', handle: '@Okorite25' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/okorite-david-west-georgina-65845a413', handle: 'David-West Okorite Georgina' },
  { icon: XIcon, label: 'X (Twitter)', href: 'https://x.com/dev_biggeorgina', handle: '@Dev_BigGeorgina' },
  { icon: Mail, label: 'Email', href: 'mailto:davidwestokorite2@gmail.com', handle: 'davidwestokorite2@gmail.com' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        to_email: 'davidwestokorite2@gmail.com',
      }, EMAILJS_PUBLIC_KEY);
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
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="CONTACT" subtitle="Let's create something amazing together" align="center" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 md:p-10 space-y-6" style={{ border: '1px solid var(--border)' }}>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Name</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required className="text-foreground placeholder:text-muted-foreground/50" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Email</label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required className="text-foreground placeholder:text-muted-foreground/50" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>Message</label>
                <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." rows={5} required className="text-foreground placeholder:text-muted-foreground/50 resize-none" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }} />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full py-6 font-semibold transition-all duration-300 rounded-xl text-base"
                style={{ background: 'var(--foreground)', color: 'var(--background)' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2"><Send size={18} />Send Message</span>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-4">
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Let's Connect</h3>
              <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                Feel free to reach out through any of these channels.
              </p>
            </div>

            {socials.map((social, i) => (
              <motion.div key={social.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 w-full transition-all duration-300"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--foreground)';
                    e.currentTarget.style.background = 'var(--muted)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'var(--glass-bg)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', pointerEvents: 'none' }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--muted)', pointerEvents: 'none' }}>
                      <social.icon size={20} style={{ color: 'var(--foreground)', pointerEvents: 'none' } as React.CSSProperties} />
                    </div>
                    <div style={{ pointerEvents: 'none' }}>
                      <p className="font-medium" style={{ color: 'var(--foreground)' }}>{social.label}</p>
                      <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} style={{ color: 'var(--muted-foreground)', pointerEvents: 'none' }} />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}