import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import HorizonHeroSection from '@/components/ui/horizon-hero-section'
import ProjectsSection from '@/components/ProjectsSection'
import ProjectDetailPage from '@/components/ProjectDetailPage'
import SkillsSection from '@/components/SkillsSection'
import { PROJECTS } from '@/data/projects'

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
            <nav aria-label='Primary' className='flex items-center gap-6 text-xs uppercase tracking-[0.12em] text-slate-300'>
              <a href='#projects' className='transition-colors hover:text-white'>
                Projects
              </a>
              <a href='#skills' className='transition-colors hover:text-white'>
                Skills
              </a>
              <a href='#contact' className='transition-colors hover:text-white'>
                Contact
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
                  href={`https://wa.me/917337262831?text=${encodeURIComponent('Hey! I want this final year project / website.')}`}
                  target='_blank'
                  rel='noreferrer'
                  className='font-bold text-emerald-400 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-300'
                >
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
