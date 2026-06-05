"use client";
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <a href="#hero">
            <img
              src="/images/logoo.png"
              alt="Logo"
              className="h-14 w-24 object-contain"
            />
          </a>

          <p className="text-muted-foreground text-sm flex items-center gap-1.5">
            © 2026 David-West Okorite Georgina. Crafted with
            <Heart size={14} className="text-lilac fill-lilac" />
          </p>

          <div className="flex items-center gap-6">
            {[ 'About', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-muted-foreground text-xs hover:text-lilac transition-colors duration-300 uppercase tracking-wider"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}