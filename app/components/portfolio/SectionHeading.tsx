"use client";
import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle, align = 'left' }: { title: string; subtitle?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`mb-8 md:mb-10 ${align === 'center' ? 'text-center' : ''}`}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-outline font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-4 text-muted-foreground text-lg max-w-xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}