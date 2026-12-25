import { motion } from 'motion/react'
import { PROJECTS } from '@/data/projects'

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id='projects'
      className='relative border-t border-white/10 px-5 py-24 sm:px-10 lg:px-[clamp(48px,5.9vw,112px)]'
    >
      <div className='relative z-10'>
        <p className='text-xs uppercase tracking-[0.08em] text-blue-400'>Selected Work</p>
        <h2 className='mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl'>Projects</h2>
        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-slate-300'>
          Click <strong className='text-white'>View Details</strong> on any project to open its full case-study
          page with overview, problem statement, solution, architecture flow, responsibilities, and engineering
          considerations.
        </p>

        <div className='mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className='flex flex-col justify-between rounded-[6px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors duration-200 hover:border-blue-400/40 hover:bg-white/[0.07]'
            >
              <div>
                <p className='text-[11px] uppercase tracking-[0.08em] text-blue-400'>{project.category}</p>
                <h3 className='mt-2 text-lg font-bold leading-snug text-white'>{project.title}</h3>
                <p className='mt-3 text-sm leading-relaxed text-slate-300'>{project.shortDescription}</p>
              </div>

              <div className='mt-5'>
                <div className='flex flex-wrap gap-1.5'>
                  {project.techStack
                    .flatMap(group => group.items)
                    .slice(0, 5)
                    .map(tech => (
                      <span
                        key={tech}
                        className='rounded-[3px] border border-white/10 bg-blue-500/15 px-2 py-0.5 text-xs text-blue-200'
                      >
                        {tech}
                      </span>
                    ))}
                </div>

                <div className='mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4'>
                  <button
                    type='button'
                    onClick={() => onSelectProject(project.id)}
                    className='rounded-[3px] bg-white px-4 py-2 text-xs font-bold tracking-[0.02em] text-[#03040a] transition-colors hover:bg-blue-400 hover:text-[#03040a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'
                  >
                    View Details ↗
                  </button>
                  <div className='flex gap-3 text-xs font-bold text-slate-300'>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target='_blank' rel='noreferrer' className='underline underline-offset-4 hover:text-white'>
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target='_blank' rel='noreferrer' className='underline underline-offset-4 hover:text-white'>
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
