"use client";
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import SectionHeading from './SectionHeading';

const stats = [
  { value: 5, suffix: '', label: 'Projects Completed' },
  { value: 1, suffix: '+', label: 'Year of Experience' },
  { value: 5, suffix: '', label: 'Tech Stacks' },
  { value: 100, suffix: '%', label: 'Commitment' },
];

function CountingNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (inView) {
      animate(motionValue, value, { duration: 2, ease: 'easeOut' });
    }
  }, [inView, motionValue, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-12 md:py-16 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <SectionHeading title="ABOUT ME" align="center" />

        <div className="grid lg:grid-cols-3 gap-12 items-start">

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1 flex justify-center"
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl"
                style={{ background: 'linear-gradient(to bottom right, var(--muted), transparent)' }}
              />
              <div
                className="relative w-full max-w-[300px] h-[380px] rounded-3xl overflow-hidden glass"
                style={{ border: '1px solid var(--border)' }}
              >
                <img
                  src="/images/prof.png"
                  alt="David-West Okorite Georgina"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, var(--background), transparent)' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div
              className="glass rounded-2xl p-8 md:p-10 text-left"
              style={{ border: '1px solid var(--border)' }}
            >
              <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--foreground)' }}>
                I'm David-West Okorite Georgina, passionate about creating clean, engaging, and user-friendly digital experiences. I enjoy bringing ideas to life through thoughtful design and functionality that makes a difference.
              </p>
              <p className="leading-relaxed mb-6" style={{ color: 'var(--muted-foreground)' }}>
                I focus on building modern, responsive, and accessible web applications that deliver seamless experiences across devices. My goal is to create solutions that are both visually appealing and easy to use.
              </p>
              <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Beyond building projects, I enjoy learning new technologies, exploring creative ideas, and continuously improving my skills. I'm always looking for opportunities to grow, collaborate, and create meaningful digital experiences.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center transition-all duration-500 cursor-default"
                  style={{ border: '1px solid var(--border)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--foreground)';
                    e.currentTarget.style.background = 'var(--muted)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'var(--glass-bg)';
                  }}
                >
                  <div
                    className="font-display text-3xl md:text-4xl font-bold mb-2 transition-transform duration-300"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <CountingNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}