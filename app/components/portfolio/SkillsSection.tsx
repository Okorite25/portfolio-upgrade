"use client";
import SectionHeading from './SectionHeading';

const skills = [
  {
    name: 'HTML',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <path fill="#E34F26" d="M6 28L4 4h24l-2 24-10 3z"/>
        <path fill="#EF652A" d="M16 29.5V6.5h10l-1.7 20z"/>
        <path fill="#fff" d="M9.5 10.5h6.5v3h-3.2l.2 2.5H16v3h-3.7l-.4-4.5H9.5zm.7 8h3l.2 2.5 2.6.7v3.1l-4.8-1.3z"/>
        <path fill="#EBEBEB" d="M16 10.5h6.5l-.2 3H16zm0 5.5h3.2l-.3 3.5-2.9.8v-3.1l2.6-.7-.2-2.5z"/>
      </svg>
    ),
  },
  {
    name: 'CSS',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <path fill="#1572B6" d="M6 28L4 4h24l-2 24-10 3z"/>
        <path fill="#33A9DC" d="M16 29.5V6.5h10l-1.7 20z"/>
        <path fill="#fff" d="M9.5 10.5H16v3H12.8l.2 2H16v3h-3.7l-.4-4.5H9.5zm.7 8h3l.2 2.5 2.6.7v3.1l-4.8-1.3z"/>
        <path fill="#EBEBEB" d="M16 10.5h6.5l-.2 3H16zm0 5h3.2l-.3 3.5-2.9.8v-3.1l2.6-.7-.1-2.5z"/>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <rect fill="#F7DF1E" width="32" height="32" rx="4"/>
        <path fill="#323330" d="M9 25.3l2.2-1.3c.4.8.8 1.4 1.7 1.4.9 0 1.4-.3 1.4-1.7V14h2.7v9.8c0 2.8-1.6 4-4 4-2.1 0-3.4-1.1-4-2.5zm9.3-.3l2.2-1.3c.6 1 1.3 1.7 2.6 1.7 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.6 2l-2 1.4c-.4-.8-1-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2 1 3.5 1.9 3.5 4.1 0 2.3-1.8 3.6-4.3 3.6-2.4 0-3.9-1.1-4.7-2.8z"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <rect fill="#3178C6" width="32" height="32" rx="4"/>
        <path fill="#fff" d="M18.6 22.3v2.5c.4.2.9.4 1.5.5s1.2.2 1.8.2c.6 0 1.2-.1 1.7-.2s1-.4 1.4-.7.7-.7.9-1.1.3-.9.3-1.5c0-.4-.1-.8-.2-1.1s-.3-.6-.5-.9-.5-.5-.8-.7-1-.5-1.5-.7c-.4-.2-.7-.3-1-.4s-.5-.3-.6-.4-.3-.3-.3-.4-.1-.3-.1-.5.1-.4.2-.5.3-.3.5-.4.4-.2.7-.2.5-.1.7-.1c.2 0 .4 0 .6.1s.4.1.6.2.3.2.5.3.3.2.4.4v-2.4c-.4-.1-.8-.2-1.2-.3s-.9-.1-1.4-.1c-.6 0-1.1.1-1.6.2s-.9.4-1.3.7-.7.7-.9 1.1-.3.9-.3 1.4c0 .8.2 1.4.6 1.9s1 1 1.9 1.4c.4.2.8.3 1.1.5s.6.3.8.4.4.3.5.5.2.4.2.6-.1.4-.2.5-.2.3-.4.4-.4.2-.6.2-.5.1-.7.1c-.5 0-1-.1-1.4-.3s-.8-.5-1.1-.8zM14 17.5H17v-2.2H8v2.2h3v8.5h3z"/>
      </svg>
    ),
  },
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <circle fill="#222" cx="16" cy="16" r="16"/>
        <circle fill="#61DAFB" cx="16" cy="16" r="3"/>
        <ellipse fill="none" stroke="#61DAFB" strokeWidth="1.5" cx="16" cy="16" rx="11" ry="4.5"/>
        <ellipse fill="none" stroke="#61DAFB" strokeWidth="1.5" cx="16" cy="16" rx="11" ry="4.5" transform="rotate(60 16 16)"/>
        <ellipse fill="none" stroke="#61DAFB" strokeWidth="1.5" cx="16" cy="16" rx="11" ry="4.5" transform="rotate(120 16 16)"/>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <circle fill="#000" cx="16" cy="16" r="16"/>
        <path fill="#fff" d="M13 10h6v1.5h-4.3v3.2h4v1.5h-4V20h4.4V21.5H13zm7 0h1.7l4.3 6.5V10H27.5v11.5H25.8L21.5 15v6.5H20z"/>
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <circle fill="#0EA5E9" cx="16" cy="16" r="16"/>
        <path fill="#fff" d="M16 9c-2.7 0-4.4 1.4-5 4.1 1-1.4 2.2-1.9 3.5-1.5.8.2 1.3.7 1.9 1.4.9 1 2 2.1 4.3 2.1 2.7 0 4.4-1.4 5-4.1-1 1.4-2.2 1.9-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C19.4 10.1 18.3 9 16 9zm-5 7c-2.7 0-4.4 1.4-5 4.1 1-1.4 2.2-1.9 3.5-1.5.8.2 1.3.7 1.9 1.4.9 1 2 2.1 4.3 2.1 2.7 0 4.4-1.4 5-4.1-1 1.4-2.2 1.9-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C14.4 17.1 13.3 16 11 16z"/>
      </svg>
    ),
  },
  {
    name: 'Git',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <rect fill="#F05032" width="32" height="32" rx="4"/>
        <path fill="#fff" d="M29.5 14.6L17.4 2.5c-.7-.7-1.8-.7-2.5 0l-2.5 2.5 3.2 3.2c.7-.3 1.6-.1 2.2.5.6.6.8 1.5.5 2.2l3.1 3.1c.7-.3 1.6-.1 2.2.5.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.6-.6-.8-1.6-.4-2.3L17 12v8.5c.3.1.5.3.7.5.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.8-.8-.8-2.2 0-3 .2-.2.5-.4.8-.5V12c-.3-.1-.5-.3-.7-.5-.6-.6-.8-1.6-.4-2.3L10.4 6l-7.9 7.9c-.7.7-.7 1.8 0 2.5l12.1 12.1c.7.7 1.8.7 2.5 0l12.4-12.4c.7-.7.7-1.8 0-2.5z"/>
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <circle fill="#24292E" cx="16" cy="16" r="16"/>
        <path fill="#fff" d="M16 6C10.5 6 6 10.5 6 16c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1 .8-.2 1.7-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5C23.1 24.2 26 20.4 26 16c0-5.5-4.5-10-10-10z"/>
      </svg>
    ),
  },
  {
    name: 'Responsive Design',
    icon: (
      <svg viewBox="0 0 32 32" width="40" height="40">
        <rect fill="#c084fc" width="32" height="32" rx="4"/>
        <rect fill="none" stroke="#fff" strokeWidth="1.8" x="4" y="7" width="18" height="13" rx="2"/>
        <rect fill="none" stroke="#fff" strokeWidth="1.8" x="19" y="12" width="9" height="13" rx="2"/>
        <line stroke="#fff" strokeWidth="1.8" x1="10" y1="20" x2="10" y2="23"/>
        <line stroke="#fff" strokeWidth="1.8" x1="7" y1="23" x2="13" y2="23"/>
      </svg>
    ),
  },
];

function SkillCard({ skill }: { skill: typeof skills[0] }) {
  return (
    <div
      className="group cursor-default mx-3 rounded-2xl p-5 transition-all duration-500 flex flex-col items-center justify-center gap-3 min-w-[110px]"
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.10)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}
    >
      <div className="transition-transform duration-300 group-hover:scale-110">
        {skill.icon}
      </div>
      <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-300 text-center whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}

export default function SkillsSection() {
  const tripled = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="relative py-10 md:py-16 overflow-hidden scroll-mt-20">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <SectionHeading
          title="SKILLS"
          subtitle="Technologies and tools I work with daily"
          align="center"
        />
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#1B1325] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#1B1325] to-transparent pointer-events-none" />

        <div
          className="flex items-center"
          style={{ animation: 'marquee 12s linear infinite' }}
        >
          {tripled.map((skill, i) => (
            <SkillCard key={i} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}