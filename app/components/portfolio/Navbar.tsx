"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function LagosTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-US', {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime(formatted);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
      <span>Lagos</span>
      <span className="font-mono" style={{ color: 'var(--foreground)' }}>{time}</span>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-strong py-3 backdrop-blur-xl' : 'py-4'}`}
        style={{
          background: scrolled ? 'var(--glass-bg)' : 'transparent',
          borderBottom: `1px solid ${theme === 'dark' ? 'rgba(196,181,253,0.2)' : 'rgba(0,0,0,0.15)'}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

          {/* Lagos Time - left */}
          <LagosTime />

          {/* Desktop Nav - center */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-body transition-all duration-300 tracking-wide uppercase group"
                style={{ color: 'var(--muted-foreground)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--foreground)' }}
                />
              </a>
            ))}
          </div>

          {/* Right side - theme + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--foreground)';
                e.currentTarget.style.borderColor = 'var(--foreground)';
                e.currentTarget.style.color = 'var(--background)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--muted-foreground)';
              }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a
              href="#contact"
              className="relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500 overflow-hidden group"
              style={{ color: 'var(--foreground)', border: '1px solid var(--border)' }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--background)';
                e.currentTarget.style.borderColor = 'var(--foreground)';
                e.currentTarget.style.background = 'var(--foreground)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--foreground)';
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile right side */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--foreground)';
                e.currentTarget.style.color = 'var(--background)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--muted-foreground)';
              }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: 'var(--foreground)' }}
              className="p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-4/5 max-w-sm flex flex-col px-6 pt-8 pb-8 shadow-2xl"
            style={{ background: 'var(--background)', borderLeft: '1px solid var(--border)' }}
          >
            {/* Close button */}
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span>Lagos time active</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                style={{ color: 'var(--foreground)', border: '1px solid var(--border)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--foreground)';
                  e.currentTarget.style.color = 'var(--background)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--foreground)';
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex flex-col gap-1 flex-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-xl font-display transition-all duration-300 py-4 px-3 rounded-xl"
                  style={{ color: 'var(--foreground)', borderBottom: '1px solid var(--border)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--foreground)')}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* Bottom CTA */}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-8 w-full py-3.5 rounded-full text-center text-sm font-medium transition-all duration-300"
              style={{ background: 'var(--foreground)', color: 'var(--background)' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Let's Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }}
          />
        )}
      </AnimatePresence>
    </>
  );
}