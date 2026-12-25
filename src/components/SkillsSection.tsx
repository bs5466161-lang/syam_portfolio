import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { PROJECTS } from '@/data/projects'

interface TimelineSkill {
  name: string
  category: string
  badge: string
  accent: string
  summary: string
  primaryProjectId: string
  relatedProjectIds: string[]
}

const TIMELINE_SKILLS: TimelineSkill[] = [
  {
    name: 'React.js',
    category: 'Web Frontend',
    badge: 'Re',
    accent: '#c99a45',
    summary: 'Responsive dashboards, role-based portals, and interactive state-driven interfaces.',
    primaryProjectId: 'tltmp-platform',
    relatedProjectIds: ['tltmp-platform', 'student-management-system', 'ai-command-control', 'ai-editable-dashboard', 'leave-management'],
  },
  {
    name: 'Flutter',
    category: 'Cross-Platform Mobile',
    badge: 'Fl',
    accent: '#6f7d86',
    summary: 'Cross-platform mobile apps synchronized with React.js web dashboards and REST APIs.',
    primaryProjectId: 'student-management-system',
    relatedProjectIds: ['tltmp-platform', 'student-management-system', 'ai-command-control', 'nutrition-ai'],
  },
  {
    name: 'Node.js & Express.js',
    category: 'Backend Services',
    badge: 'No',
    accent: '#5a9a4e',
    summary: 'Modular RESTful APIs, authentication middleware, and workflow automation.',
    primaryProjectId: 'leave-management',
    relatedProjectIds: ['leave-management', 'tltmp-platform', 'ai-editable-dashboard', 'ai-healthcare-assistant'],
  },
  {
    name: 'PostgreSQL',
    category: 'Relational Database',
    badge: 'Pg',
    accent: '#a27b54',
    summary: 'Structured relational schemas for LMS courses, students, assessments, and audit logs.',
    primaryProjectId: 'tltmp-platform',
    relatedProjectIds: ['tltmp-platform', 'student-management-system', 'ai-command-control', 'nutrition-ai'],
  },
  {
    name: 'MongoDB',
    category: 'NoSQL Database',
    badge: 'Mg',
    accent: '#5a9a4e',
    summary: 'Flexible document storage for query-driven analytics and conversational health records.',
    primaryProjectId: 'ai-editable-dashboard',
    relatedProjectIds: ['ai-editable-dashboard', 'ai-healthcare-assistant'],
  },
  {
    name: 'AI / LLM APIs',
    category: 'AI Integration',
    badge: 'AI',
    accent: '#ffae21',
    summary: 'Natural-language queries, dynamic dashboard generation, recipes, and contextual chat.',
    primaryProjectId: 'ai-command-control',
    relatedProjectIds: ['ai-command-control', 'ai-editable-dashboard', 'nutrition-ai', 'ai-healthcare-assistant'],
  },
  {
    name: 'JWT & RBAC',
    category: 'Security & Access',
    badge: 'Jw',
    accent: '#cf5f4c',
    summary: 'Token-based authentication and role separation for students, trainers, managers, and admins.',
    primaryProjectId: 'student-management-system',
    relatedProjectIds: ['student-management-system', 'tltmp-platform', 'ai-healthcare-assistant', 'leave-management'],
  },
  {
    name: 'MySQL',
    category: 'Relational Database',
    badge: 'My',
    accent: '#c99a45',
    summary: 'Reliable relational persistence for employee leave requests and approval workflows.',
    primaryProjectId: 'leave-management',
    relatedProjectIds: ['leave-management'],
  },
]

const CERTIFICATIONS = [
  'Basic Python — Infosys Springboard',
  'C Programming — Infosys Springboard',
  'Business Writing Skills — EDX',
  'Introduction to Cyber Security — Cisco Networking Academy',
  'Introduction to Modern AI — Cisco Networking Academy',
  'Introduction to Data Analytics — Cisco Networking Academy',
]

const EASE = [0.22, 1, 0.36, 1] as const

interface SkillsSectionProps {
  onSelectProject: (projectId: string) => void
}

export default function SkillsSection({ onSelectProject }: SkillsSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id='about'
      className='relative z-10 border-t border-white/10 px-5 py-24 sm:px-10 lg:px-[clamp(48px,5.9vw,112px)]'
    >
      <span id='skills' className='sr-only' />

      <div className='mx-auto max-w-5xl'>
        <div className='text-center'>
          <p className='text-xs uppercase tracking-[0.1em] text-blue-400'>Toolkit &amp; Journey</p>
          <h2 className='mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl'>Skills</h2>
          <p className='mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300'>
            Scroll along the line to explore each skill. Click any skill card to jump directly to its related project page.
          </p>
        </div>

        {/* Center scroll-linked timeline */}
        <div ref={timelineRef} className='relative mt-16'>
          {/* Background guide line */}
          <div
            aria-hidden
            className='absolute bottom-0 left-5 top-0 w-px bg-white/15 md:left-1/2 md:-translate-x-1/2'
          />
          {/* Animated scroll-fill line */}
          <motion.div
            aria-hidden
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className='absolute bottom-0 left-5 top-0 w-[2px] bg-blue-400 md:left-1/2 md:-translate-x-1/2'
          />

          <div className='space-y-10 md:space-y-12'>
            {TIMELINE_SKILLS.map((skill, index) => {
              const isLeft = index % 2 === 0
              const primaryProject = PROJECTS.find(p => p.id === skill.primaryProjectId)

              return (
                <div
                  key={skill.name}
                  className='relative grid grid-cols-1 md:grid-cols-2 md:gap-12'
                >
                  {/* Node dot on center line */}
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className='absolute left-5 top-7 z-10 size-3.5 -translate-x-1/2 rounded-full border-2 border-[#03040a] shadow-sm md:left-1/2'
                    style={{ backgroundColor: skill.accent }}
                  />

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-4 md:text-right' : 'md:col-start-2 md:pl-4 md:text-left'
                    }`}
                  >
                    <button
                      type='button'
                      onClick={() => onSelectProject(skill.primaryProjectId)}
                      className='group w-full rounded-[6px] border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-white/[0.08]'
                    >
                      <div className={`flex items-center gap-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <span
                          className='flex size-10 shrink-0 items-center justify-center rounded-[4px] text-xs font-bold text-white transition-transform duration-200 group-hover:rotate-6'
                          style={{ backgroundColor: `${skill.accent}35` }}
                        >
                          {skill.badge}
                        </span>
                        <div className={`min-w-0 ${isLeft ? 'md:text-right' : ''}`}>
                          <p className='text-[10px] font-bold uppercase tracking-[0.08em] text-blue-400'>
                            {skill.category}
                          </p>
                          <h3 className='text-lg font-bold text-white'>{skill.name}</h3>
                        </div>
                      </div>

                      <p className={`mt-3 text-sm leading-relaxed text-slate-300 ${isLeft ? 'md:text-right' : ''}`}>
                        {skill.summary}
                      </p>

                      {primaryProject && (
                        <div
                          className={`mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 text-xs font-bold text-white ${
                            isLeft ? 'md:justify-end' : 'justify-start'
                          }`}
                        >
                          <span className='text-blue-400'>Open project:</span>
                          <span className='underline decoration-white/25 underline-offset-4 group-hover:decoration-blue-400'>
                            {primaryProject.title} ↗
                          </span>
                        </div>
                      )}
                    </button>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Certifications & Education */}
        <div className='mt-24 grid gap-10 border-t border-white/10 pt-14 lg:grid-cols-2'>
          <div>
            <p className='text-xs uppercase tracking-[0.08em] text-blue-400'>Credentials</p>
            <h3 className='mt-2 text-2xl font-bold tracking-tight text-white'>Certifications</h3>
            <ul className='mt-6 space-y-2.5 text-sm leading-relaxed text-slate-300'>
              {CERTIFICATIONS.map(cert => (
                <li key={cert} className='flex items-start gap-3'>
                  <span className='mt-2 size-1.5 shrink-0 rounded-full bg-blue-400' />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='self-start rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md'>
            <p className='text-xs uppercase tracking-[0.08em] text-blue-400'>Education</p>
            <div className='mt-4 space-y-4'>
              <div className='border-b border-white/10 pb-3'>
                <p className='text-base font-bold text-white'>
                  B.C.A – Bachelor of Computer Applications
                </p>
                <p className='mt-1 text-xs text-slate-300'>
                  Veda College Tatipaka, Adikavi Nannaya University · Mar 2026 · CGPA: 8.3
                </p>
              </div>
              <div className='border-b border-white/10 pb-3'>
                <p className='text-base font-bold text-white'>Board of Intermediate</p>
                <p className='mt-1 text-xs text-slate-300'>
                  Sasi Junior College, Palakollu · Mar 2023 · GPA: 72.2%
                </p>
              </div>
              <div>
                <p className='text-base font-bold text-white'>SSC</p>
                <p className='mt-1 text-xs text-slate-300'>
                  Gowtham Model School, Malkipuram · Mar 2021 · GPA: 93.8%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
