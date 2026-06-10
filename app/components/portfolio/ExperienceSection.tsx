"use client";
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    year: '2026 - Present',
    role: 'Frontend Developer Intern',
    company: 'Afridam AI',
    description: 'Working with Afridam AI, a forward-thinking startup, building and maintaining modern web interfaces. Responsibilities include developing responsive UI components, implementing pixel-perfect designs from Figma, optimizing web performance, integrating REST APIs, collaborating with cross-functional teams, and delivering clean, scalable frontend code using React and Next.js.',
    highlights: ['React & Next.js', 'UI Components', 'Figma to Code', 'API Integration', 'Responsive Design', 'Performance Optimization', 'Tailwind CSS'],
  },
  {
    year: '2026 - Present',
    role: 'Freelance Frontend Developer',
    company: 'Freelance & Personal Brand',
    description: 'Building modern, responsive web experiences for personal branding and client projects. Crafting clean UI components, translating designs into functional interfaces, and delivering performant web solutions tailored to each client\'s needs.',
    highlights: ['Client Projects', 'Personal Brand', 'React & Next.js', 'Responsive Design', 'Tailwind CSS'],
  },
  {
    year: '2025 - Present',
    role: 'Mentored Frontend Developer',
    company: 'Personal Tutoring & Mentorship',
    description: 'Support from a Senior Full Stack Developer.',
    highlights: ['Mentorship', 'freeCodeCamp', 'YouTube', 'HTML & CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
];

type TimelineItemProps = {
  exp: {
    year: string;
    role: string;
    company: string;
    description: string;
    highlights: string[];
  };
  index: number;
  isLast: boolean;
};

function TimelineItem({ exp, index, isLast }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="relative flex gap-8"
    >
      {/* Timeline line */}
      <div className="hidden md:flex flex-col items-center">
        <div className="w-4 h-4 rounded-full shrink-0 mt-2" style={{ background: 'var(--foreground)' }} />
        {!isLast && (
          <div className="w-px flex-1" style={{ background: 'linear-gradient(to bottom, var(--border), transparent)' }} />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <div className="glass rounded-2xl p-6 md:p-8 transition-all duration-500 group" style={{ border: '1px solid var(--border)' }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-xl font-bold transition-colors duration-300" style={{ color: 'var(--foreground)' }}>
                {exp.role}
              </h3>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{exp.company}</p>
            </div>
            <span className="text-sm font-medium shrink-0" style={{ color: 'var(--muted-foreground)' }}>
              {exp.year}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted-foreground)' }}>
            {exp.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {exp.highlights.map((h) => (
              <span
                key={h}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: 'var(--muted)', color: 'var(--foreground)' }}
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-12 md:py-16 pb-0 md:pb-0 overflow-hidden scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="EXPERIENCE"
          subtitle="My Professional Journey and Career Milestones"
          align="center"
        />
        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <TimelineItem
              key={`${exp.year}-${i}`}
              exp={exp}
              index={i}
              isLast={i === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}