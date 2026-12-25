import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Award, BriefcaseBusiness, Code2, EllipsisVertical, FolderKanban, GraduationCap, House, Mail, Moon, Sun, UserRound, BookOpenText, X } from 'lucide-react'
import { nav, site } from '../config/site'
import { seo } from '../config/seo'

function Logo() {
  return (
    <Link to="/" aria-label={`${site.name} home`} className="flex items-center gap-3 font-display text-lg font-bold text-white">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-sky-500 text-sm text-white">JP</span>
      <span>{site.name}<span className="ml-1 text-sky-400">.</span></span>
    </Link>
  )
}

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#070b1f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
        <Logo />
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'} className="btn-ghost h-10 w-10 p-0 sm:h-auto sm:w-auto sm:px-4 sm:py-2">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span className="hidden text-sm sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <Link to="/#contact" className="btn-primary px-4 py-2.5 text-sm sm:px-5">Let’s talk <Mail size={15} /></Link>
        </div>
      </div>
    </header>
  )
}

const sectionIcons = {
  Home: House,
  About: UserRound,
  Skills: Code2,
  Projects: FolderKanban,
  Education: GraduationCap,
  Experience: BriefcaseBusiness,
  Publication: BookOpenText,
  'Certificates & awards': Award,
  Contact: Mail,
}

function SectionMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const triggerRef = useRef(null)
  const { hash, pathname } = useLocation()
  const navigate = useNavigate()
  const active = pathname === '/' ? hash ? `/${hash}` : '/#home' : pathname

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (!menuRef.current?.contains(event.target) && !triggerRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="fixed top-1/2 right-4 z-50 -translate-y-1/2 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.nav ref={menuRef} id="portfolio-section-menu" aria-label="Portfolio sections"
            initial={{ opacity: 0, x: 14, scale: 0.97 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }} className="glass absolute top-1/2 right-14 max-h-[80dvh] w-[min(290px,calc(100vw-5.5rem))] -translate-y-1/2 overflow-y-auto p-3 shadow-2xl shadow-black/50 sm:right-16 sm:p-4">
            <div className="mb-3 px-2 pt-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300">Explore</p>
              <p className="mt-1 font-display text-lg font-bold text-white">My portfolio</p>
            </div>
            <div className="space-y-1">
              {nav.map(([label, href], index) => {
                const Icon = sectionIcons[label] || UserRound
                const selected = active === href
                return (
                  <Link key={href} to={href} onClick={(event) => {
                    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                    event.preventDefault()
                    setOpen(false)
                    navigate(href)
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
                  }} aria-current={selected ? 'page' : undefined}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${selected ? 'bg-violet-500/20 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                    <span className={`grid h-8 w-8 place-items-center rounded-lg transition ${selected ? 'bg-violet-500/25 text-violet-200' : 'bg-white/5 text-slate-500 group-hover:text-sky-300'}`}>
                      <Icon size={16} aria-hidden />
                    </span>
                    <span className="flex-1 text-sm font-semibold">{label}</span>
                    <span className="font-mono text-[10px] text-slate-600">{String(index + 1).padStart(2, '0')}</span>
                  </Link>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <button ref={triggerRef} type="button" aria-label={open ? 'Close portfolio sections' : 'Open portfolio sections'}
        aria-expanded={open} onClick={() => setOpen(!open)}
        className={`grid h-12 w-12 place-items-center rounded-2xl border shadow-xl backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 ${open ? 'border-violet-300/40 bg-violet-600 text-white shadow-violet-950/40' : 'border-white/15 bg-[#111735]/90 text-slate-200 hover:border-sky-300/50 hover:text-white'}`}>
        {open ? <X size={20} /> : <EllipsisVertical size={22} />}
      </button>
      <span className="mt-2 block text-center text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">Menu</span>
    </div>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
      className="fixed right-5 bottom-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#111735] text-white shadow-xl transition hover:-translate-y-1 hover:border-sky-400">
      <ArrowUp size={18} />
    </button>
  )
}

function useSeo(pathname, hash) {
  useEffect(() => {
    const pagePath = pathname === '/' && hash ? hash.replace(/^#/, '/') : pathname
    const [title, description] = seo[pagePath] || seo['/']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
  }, [pathname, hash])
}

export default function Layout({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark')
  const { pathname, hash } = useLocation()
  const reduceMotion = useReducedMotion()
  useSeo(pathname, hash)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded bg-white px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={`${pathname}${hash}`} id="main"
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.995 }}
          transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen pt-[72px]">{children}</motion.main>
      </AnimatePresence>
      <SectionMenu />
      <BackToTop />
    </>
  )
}
