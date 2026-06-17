"use client";
import { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'GodFactor Shoe Brand',
    description: 'A cutting-edge e-commerce platform for a high-end shoe brand, featuring sleek design, and an intuitive shopping experience.',
    image: '/images/godfactor.png',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    github: '',
    live: 'https://godfactorbrand.com',
  },
  {
    title: 'SHOP.CO',
    description: 'A sleek, modern e-commerce website for a trendy fashion brand, featuring a visually stunning design, seamless user experience, and optimized performance.',
    image: '/images/shopco.png',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Okorite25/shopco',
    live: 'https://shop-co-nine-beta.vercel.app/',
  },
  {
    title: 'Beginners Portfolio',
    description: 'A visually stunning portfolio website designed to showcase the work of a beginner frontend developer, featuring a clean and modern design, intuitive navigation, and optimized performance.',
    image: '/images/port.png',
    tech: ['React', 'Tailwind CSS'],
    github: 'https://github.com/Okorite25/beginners-portfolio',
    live: 'https://davidwestokoritegeorgina.vercel.app/',
  },
  {
    title: 'MEGA.NEWS',
    description: 'A modern news aggregation website that delivers the latest headlines and stories in a visually stunning format, featuring a clean design, intuitive navigation, and optimized performance.',
    image: '/images/mega.png',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Okorite25/mega-news',
    live: 'https://magazine-theta-lake.vercel.app/',
  },
  {
    title: 'Benny Miles Portfolio',
    description: 'A visually stunning portfolio website designed to showcase the work of a Graphics Designer.',
    image: '/images/benny.png',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Okorite25/benny_miles',
    live: 'https://benny-miles.vercel.app/',
  },
];

const AUTOPLAY_DELAY = 8000;

export default function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else setItemsPerView(2);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = Math.max(0, projects.length - itemsPerView);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = () => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    timerRef.current = setTimeout(next, AUTOPLAY_DELAY);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, next]);

  const itemWidth = 100 / itemsPerView;

  return (
    <section id="projects" className="relative py-12 md:py-16 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="PROJECTS"
          subtitle="A selection of my recent work and personal projects"
          align="center"
        />

        <div className="relative">
          {/* Prev button */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg"
            style={{ background: 'var(--muted)', color: 'var(--foreground)', border: '1px solid var(--border)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--foreground)', e.currentTarget.style.borderColor = 'var(--foreground)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="overflow-x-hidden py-3">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * itemWidth}%)` }}
            >
              {projects.map((project, i) => (
                <div
                  key={project.title}
                  style={{ minWidth: `${itemWidth}%` }}
                  className="px-3"
                >
                  <ProjectCard project={project} index={i} />
                </div>
              ))}
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg"
            style={{ background: 'var(--muted)', color: 'var(--foreground)', border: '1px solid var(--border)' }}
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                background: i === current ? 'var(--foreground)' : 'var(--border)',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}