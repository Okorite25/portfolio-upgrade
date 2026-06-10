"use client";
import { motion } from 'framer-motion';
import FloatingScene from './FloatingScene';
import { useTheme } from './ThemeProvider';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};

export default function HeroSection() {
  const { theme } = useTheme();

  return (
    <section id="hero" className="relative min-h-[80vh] md:min-h-screen flex items-center overflow-hidden pt-20 md:pt-28">
      <FloatingScene />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Code image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="hidden lg:block order-last relative w-full h-[480px]"
          >
            <img
              src="/images/new.png"
              alt="Coding"
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{ filter: theme === 'dark' ? 'brightness(0.55) saturate(0.6) hue-rotate(200deg)' : 'brightness(0.85) saturate(0.5) hue-rotate(180deg)' }}
            />
            <div className="absolute inset-y-0 left-0 w-1/2 z-10" style={{ background: 'linear-gradient(to right, var(--background) 0%, transparent 100%)' }} />
            <div className="absolute inset-y-0 right-0 w-1/3 z-10" style={{ background: 'linear-gradient(to left, var(--background) 0%, transparent 100%)' }} />
            <div className="absolute inset-x-0 top-0 h-1/3 z-10" style={{ background: 'linear-gradient(to bottom, var(--background) 0%, transparent 100%)' }} />
            <div className="absolute inset-x-0 bottom-0 h-1/3 z-10" style={{ background: 'linear-gradient(to top, var(--background) 0%, transparent 100%)' }} />
          </motion.div>

          {/* Text Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="text-center lg:text-left order-first">
            <motion.h1 variants={itemVariants} className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              <span style={{ color: 'var(--foreground)' }}>David-West</span><br />
              <span style={{ color: 'var(--foreground)' }}>Okorite</span><br />
              <span style={{ color: 'var(--muted-foreground)' }}>Georgina</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl max-w-lg mb-8 leading-relaxed mx-auto lg:mx-0" style={{ color: 'var(--muted-foreground)' }}>
              Turning ideas into modern, responsive, and engaging digital experiences.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start items-center gap-4 mb-10">
              <a
                href="#contact"
                className="relative px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 group overflow-hidden"
                style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--foreground)';
                  e.currentTarget.style.color = 'var(--background)';
                  e.currentTarget.style.borderColor = 'var(--foreground)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--foreground)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                }}
              >
                Get In Touch
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2"
                style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--foreground)';
                  e.currentTarget.style.color = 'var(--background)';
                  e.currentTarget.style.borderColor = 'var(--foreground)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--foreground)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                View CV
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center lg:justify-start items-center gap-5">
              {[
                { href: 'https://github.com/Okorite25', icon: <GithubIcon /> },
                { href: 'https://linkedin.com/in/okorite-david-west-georgina-65845a413', icon: <LinkedinIcon /> },
                { href: 'https://wa.me/2348145384411', icon: <WhatsappIcon /> },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-all duration-300"
                  style={{ color: 'var(--muted-foreground)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted-foreground)')}
                >
                  {social.icon}
                </a>
              ))}
              <div className="h-px w-16" style={{ background: 'var(--border)' }} />
              <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--muted-foreground)' }}>Available for work</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}