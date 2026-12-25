import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import HorizonHeroSection from '@/components/ui/horizon-hero-section'
import ProjectsSection from '@/components/ProjectsSection'
import ProjectDetailPage from '@/components/ProjectDetailPage'
import SkillsSection from '@/components/SkillsSection'
import { PROJECTS } from '@/data/projects'

const WhatsAppIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden className={className}>
    <path d='M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.96 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z' />
  </svg>
)

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    const hash = window.location.hash
    return hash.startsWith('#project/') ? hash.slice('#project/'.length) : null
  })

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash
      if (hash.startsWith('#project/')) {
        setActiveProjectId(hash.slice('#project/'.length))
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        setActiveProjectId(null)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openProject = (id: string) => {
    window.location.hash = `#project/${id}`
    setActiveProjectId(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeProject = () => {
    window.location.hash = '#projects'
    setActiveProjectId(null)
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const activeIndex = activeProjectId ? PROJECTS.findIndex(p => p.id === activeProjectId) : -1
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null
  const prevProject = activeIndex > 0 ? PROJECTS[activeIndex - 1] : null
  const nextProject = activeIndex >= 0 && activeIndex < PROJECTS.length - 1 ? PROJECTS[activeIndex + 1] : null

  return (
    <AnimatePresence mode='wait'>
      {activeProject ? (
        <ProjectDetailPage
          key={activeProject.id}
          project={activeProject}
          prevProject={prevProject}
          nextProject={nextProject}
          onBack={closeProject}
          onNavigate={openProject}
        />
      ) : (
        <motion.div
          key='home'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className='min-h-screen bg-[#03040a] text-[#f8fafc]'
        >
          {/* Top navigation */}
          <header className='fixed left-0 right-0 top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#03040a]/70 px-6 py-4 backdrop-blur-md sm:px-10'>
            <a href='#' className='text-sm font-bold tracking-[0.18em] text-white'>
              SYAM
            </a>
            <nav aria-label='Primary' className='flex items-center gap-5 text-xs uppercase tracking-[0.12em] text-slate-300 sm:gap-6'>
              <a href='#projects' className='transition-colors hover:text-white'>
                Projects
              </a>
              <a href='#skills' className='transition-colors hover:text-white'>
                Skills
              </a>
              <a href='#contact' className='transition-colors hover:text-white'>
                Contact
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=917337262831&text=${encodeURIComponent('Hey! I want a final year project / website. Preferred language/tech stack (e.g., Python, React, Flutter, Java, Node.js): ')}`}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 rounded-[3px] bg-emerald-400 px-3 py-1.5 font-bold text-[#03040a] transition-transform hover:-translate-y-0.5'
              >
                <WhatsAppIcon className='size-3.5' />
                <span className='hidden sm:inline'>WhatsApp</span>
              </a>
            </nav>
          </header>

          {/* Three.js Horizon Hero Section (no video) */}
          <HorizonHeroSection
            name='SYAM'
            taglineLine1='Full-Stack Developer · Building Real-Time Projects,'
            taglineLine2='scalable web apps (React.js, Node.js, Express) & mobile apps (Flutter, Kotlin)'
          />

          {/* Portfolio Content below the Horizon Hero — unified dark cosmos theme */}
          <div className='relative z-10 bg-[#03040a]/85 text-[#f8fafc] backdrop-blur-[2px]'>
            <ProjectsSection onSelectProject={openProject} />
            <SkillsSection onSelectProject={openProject} />

            <footer
              id='contact'
              className='relative z-10 border-t border-white/10 px-5 py-16 sm:px-10 lg:px-[clamp(48px,5.9vw,112px)]'
            >
              <p className='text-xs uppercase tracking-[0.08em] text-blue-400'>Contact</p>
              <h2 className='mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl'>
                Syam Surya Venkata Sai Kumar
              </h2>
              <div className='mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm text-slate-300'>
                <a
                  href={`https://api.whatsapp.com/send?phone=917337262831&text=${encodeURIComponent('Hey! I want a final year project / website. Preferred language/tech stack (e.g., Python, React, Flutter, Java, Node.js): ')}`}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-2 font-bold text-emerald-400 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-300'
                >
                  <WhatsAppIcon className='size-4' />
                  WhatsApp (+91 7337262831) ↗
                </a>
                <a href='mailto:bs54661611@gmail.com' className='underline decoration-white/25 underline-offset-4 hover:text-white'>
                  bs54661611@gmail.com
                </a>
                <a href='tel:+917337262831' className='underline decoration-white/25 underline-offset-4 hover:text-white'>
                  +91 7337262831
                </a>
                <span>DR Ambedkar Konaseema Dist, Andhra Pradesh 533252</span>
              </div>
            </footer>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
