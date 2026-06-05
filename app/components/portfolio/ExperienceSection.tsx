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
    role: 'Self-Taught Frontend Developer',
    company: 'Independent Learning',
    description: 'Began my frontend development journey through YouTube tutorials and freeCodeCamp, dedicating consistent hours to mastering HTML, CSS, JavaScript, and React. Built real-world projects from scratch to solidify my understanding of modern web development principles and best practices.',
    highlights: ['freeCodeCamp', 'YouTube', 'HTML & CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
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
        <div className="w-4 h-4 rounded-full bg-purple-400 purple-glow shrink-0 mt-2" />
        {!isLast && <div className="w-px flex-1 bg-gradient-to-b from-purple-400/40 to-transparent" />}
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <div className="glass rounded-2xl p-6 md:p-8 hover:purple-100 transition-all duration-500 group">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground group-hover:text-purple-400 transition-colors duration-300">
                {exp.role}
              </h3>
              <p className="text-purple-400/80 text-sm">{exp.company}</p>
            </div>
            <span className="text-muted-foreground text-sm font-medium shrink-0">
              {exp.year}
            </span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {exp.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {exp.highlights.map((h) => (
              <span key={h} className="px-3 py-1 rounded-full bg-purple-400/10 text-purple-400 text-xs font-medium">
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
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] rounded-full bg-purple-400/5 blur-[100px]" />

      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          title="EXPERIENCE"
          subtitle="My  Professional Journey and Career Milestones"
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