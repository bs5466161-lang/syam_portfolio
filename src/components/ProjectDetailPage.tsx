import { motion } from 'motion/react'
import type { ProjectItem } from '@/data/projects'

interface ProjectDetailPageProps {
  project: ProjectItem
  prevProject: ProjectItem | null
  nextProject: ProjectItem | null
  onBack: () => void
  onNavigate: (projectId: string) => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export default function ProjectDetailPage({
  project,
  prevProject,
  nextProject,
  onBack,
  onNavigate,
}: ProjectDetailPageProps) {
  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: EASE }}
      className='relative min-h-screen overflow-clip bg-[#03040a] text-[#f8fafc]'
    >
      {/* Subtle dark cosmos radial glow */}
      <div
        aria-hidden
        className='pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(59,130,246,0.18),transparent_65%),radial-gradient(ellipse_60%_40%_at_85%_85%,rgba(139,92,246,0.12),transparent_60%)]'
      />

      {/* Main page content */}
      <div className='relative z-10 mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-14'>
        {/* Top bar */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className='flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6'
        >
          <button
            type='button'
            onClick={onBack}
            className='inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-bold tracking-[0.02em] text-white transition-all hover:-translate-x-0.5 hover:bg-white hover:text-[#03040a]'
          >
            ← Back to Projects
          </button>
          <span className='text-xs uppercase tracking-[0.08em] text-blue-400'>
            Case Study · Syam Surya Venkata Sai Kumar
          </span>
        </motion.header>

        {/* Hero title block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className='mt-10'
        >
          <p className='text-xs font-bold uppercase tracking-[0.1em] text-blue-400'>{project.category}</p>
          <h1 className='mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl'>
            {project.title}
          </h1>
          <p className='mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg'>
            {project.oneLiner}
          </p>

          {/* Tech badges strip */}
          <div className='mt-6 flex flex-wrap gap-2'>
            {project.techStack.flatMap(g => g.items).map(tech => (
              <span
                key={tech}
                className='rounded-[3px] border border-white/10 bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-200'
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className='mt-7 flex flex-wrap gap-4'>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='rounded-[3px] bg-white px-5 py-2.5 text-xs font-bold text-[#03040a] transition-colors hover:bg-blue-400'
                >
                  Live Demo ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='rounded-[3px] border border-white/25 bg-white/[0.05] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#03040a]'
                >
                  Source Code (GitHub) ↗
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* Overview card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className='mt-12 rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8'
        >
          <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>Project Overview</p>
          <p className='mt-3 text-sm leading-8 text-slate-300 sm:text-base'>{project.overview}</p>
        </motion.section>

        {/* Problem & Solution */}
        <div className='mt-8 grid gap-6 md:grid-cols-2'>
          <motion.section
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE }}
            className='rounded-[6px] border border-rose-500/25 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-rose-400'>Problem Statement</p>
            <p className='mt-3 text-sm leading-7 text-slate-300'>{project.problem}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE }}
            className='rounded-[6px] border border-emerald-500/25 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-emerald-400'>Engineering Solution</p>
            <p className='mt-3 text-sm leading-7 text-slate-300'>{project.solution}</p>
          </motion.section>
        </div>

        {/* Technical Architecture Flow */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className='mt-8 rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8'
        >
          <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>Technical Architecture</p>
          <div className='mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {project.architecture.map((step, index) => (
              <motion.div
                key={step.layer}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: EASE }}
                whileHover={{ y: -3 }}
                className='rounded-[4px] border border-white/10 bg-white/[0.05] p-4 transition-colors hover:border-blue-400/40'
              >
                <p className='text-[11px] font-bold uppercase tracking-[0.08em] text-blue-400'>
                  0{index + 1} · {step.layer}
                </p>
                <p className='mt-2 text-xs leading-relaxed text-slate-200'>{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features & My Role */}
        <div className='mt-8 grid gap-6 md:grid-cols-2'>
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE }}
            className='rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>Key Features</p>
            <ul className='mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300'>
              {project.features.map(feature => (
                <li key={feature} className='flex items-start gap-2.5'>
                  <span className='mt-2 size-1.5 shrink-0 rounded-full bg-blue-400' />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
            className='rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>
              My Role &amp; Responsibilities
            </p>
            <ul className='mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300'>
              {project.roleAndResponsibilities.map(item => (
                <li key={item} className='flex items-start gap-2.5'>
                  <span className='mt-2 size-1.5 shrink-0 rounded-full bg-rose-400' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Categorized Tech Stack */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: EASE }}
          className='mt-8 rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8'
        >
          <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>Technology Stack</p>
          <div className='mt-4 flex flex-wrap gap-3'>
            {project.techStack.map(group => (
              <div
                key={group.category}
                className='rounded-[4px] border border-white/10 bg-white/[0.05] px-4 py-3'
              >
                <p className='text-[10px] font-bold uppercase tracking-[0.08em] text-blue-400'>
                  {group.category}
                </p>
                <div className='mt-2 flex flex-wrap gap-1.5'>
                  {group.items.map(tech => (
                    <span
                      key={tech}
                      className='rounded-[3px] bg-blue-500/15 px-2.5 py-0.5 text-xs font-bold text-blue-200'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Engineering Challenges & Real-World Applications */}
        <div className='mt-8 grid gap-6 md:grid-cols-2'>
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: EASE }}
            className='rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>
              Engineering Considerations
            </p>
            <ul className='mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300'>
              {project.challenges.map(item => (
                <li key={item} className='flex items-start gap-2.5'>
                  <span className='mt-2 size-1.5 shrink-0 rounded-full bg-slate-400' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.08, ease: EASE }}
            className='rounded-[6px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md'
          >
            <p className='text-xs font-bold uppercase tracking-[0.08em] text-blue-400'>
              Real-World Applications
            </p>
            <ul className='mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300'>
              {project.applications.map(item => (
                <li key={item} className='flex items-start gap-2.5'>
                  <span className='mt-2 size-1.5 shrink-0 rounded-full bg-emerald-400' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Recruiter CTA */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: EASE }}
          className='mt-10 rounded-[6px] border border-blue-400/25 bg-blue-500/10 p-7 text-white backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-6'
        >
          <div>
            <p className='text-xs uppercase tracking-[0.1em] text-blue-400'>Interested in working together?</p>
            <h2 className='mt-2 text-xl font-bold sm:text-2xl'>
              Let&apos;s talk about how I can contribute to your team.
            </h2>
            <p className='mt-2 text-sm text-slate-300'>
              Web &amp; Full-Stack Developer · React.js, Node.js, Flutter, PostgreSQL, AI Integration
            </p>
          </div>
          <div className='mt-5 flex shrink-0 flex-wrap gap-3 sm:mt-0'>
            <a
              href={`https://api.whatsapp.com/send?phone=917337262831&text=${encodeURIComponent(`Hey! I want this final year project: ${project.title}. Which language/tech stack would you like for this project? (e.g., Python, React, Flutter, Java, Node.js): `)}`}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-2 rounded-[3px] bg-emerald-400 px-5 py-2.5 text-xs font-bold text-[#03040a] transition-transform hover:-translate-y-0.5'
            >
              <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden className='size-4'>
                <path d='M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.96 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z' />
              </svg>
              WhatsApp ↗
            </a>
            <a
              href='mailto:bs54661611@gmail.com'
              className='rounded-[3px] bg-blue-400 px-5 py-2.5 text-xs font-bold text-[#03040a] transition-transform hover:-translate-y-0.5'
            >
              Email Me ↗
            </a>
            <button
              type='button'
              onClick={onBack}
              className='rounded-[3px] border border-white/25 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/10'
            >
              All Projects
            </button>
          </div>
        </motion.section>

        {/* Previous / Next project navigation */}
        <nav
          aria-label='Project navigation'
          className='mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6'
        >
          {prevProject ? (
            <button
              type='button'
              onClick={() => onNavigate(prevProject.id)}
              className='text-left text-sm font-bold text-white underline decoration-white/25 underline-offset-4 transition-transform hover:-translate-x-0.5 hover:decoration-blue-400'
            >
              ← {prevProject.title}
            </button>
          ) : (
            <span />
          )}
          {nextProject && (
            <button
              type='button'
              onClick={() => onNavigate(nextProject.id)}
              className='text-right text-sm font-bold text-white underline decoration-white/25 underline-offset-4 transition-transform hover:translate-x-0.5 hover:decoration-blue-400'
            >
              {nextProject.title} →
            </button>
          )}
        </nav>
      </div>
    </motion.div>
  )
}
