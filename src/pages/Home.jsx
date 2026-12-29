import { ArrowDown, ArrowUpRight, Award, Code2, ExternalLink, GraduationCap, MapPin, Play, Sparkles, Phone, BookOpenCheck, Trophy } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Reveal } from '../components/ui'
import { site } from '../config/site'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

function SectionTitle({ eyebrow, title, text, spacious = false }) {
  return (
    <Reveal className={`${spacious ? 'mb-9' : 'mb-4'} max-w-2xl`}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">{eyebrow}</p>
      <h2 className={`${spacious ? 'mt-3 text-3xl md:text-4xl' : 'mt-2 text-2xl md:text-3xl'} font-bold`}>{title}</h2>
      {text && <p className={`${spacious ? 'mt-3 text-base' : 'mt-2 text-sm'} leading-relaxed text-slate-400`}>{text}</p>}
    </Reveal>
  )
}

function YouTubeEmbed({ url, title }) {
  try {
    const parsed = new URL(url)
    let id = ''
    if (parsed.hostname === 'youtu.be') id = parsed.pathname.slice(1)
    if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(parsed.hostname)) {
      id = parsed.pathname === '/watch' ? parsed.searchParams.get('v') || '' : parsed.pathname.split('/').pop() || ''
    }
    if (id && /^[\w-]{11}$/.test(id)) {
      return <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${title} project video`} loading="lazy" allowFullScreen />
    }
    if (['vimeo.com', 'www.vimeo.com'].includes(parsed.hostname)) {
      const videoId = parsed.pathname.split('/').filter(Boolean).pop()
      if (videoId && /^\d+$/.test(videoId)) {
        return <iframe className="aspect-video w-full" src={`https://player.vimeo.com/video/${videoId}`} title={`${title} project video`} loading="lazy" allowFullScreen />
      }
    }
  } catch {
    return null
  }
  return null
}

function isVideoFile(url) {
  try {
    return /\.(mp4|webm|ogg)$/i.test(new URL(url, window.location.origin).pathname)
  } catch {
    return false
  }
}

function ProjectMedia({ project }) {
  if (project.video && isVideoFile(project.video)) {
    return <video className="aspect-video w-full bg-black object-cover" controls preload="metadata" poster={project.image || undefined}>
      <source src={project.video} />
      Your browser does not support video playback.
    </video>
  }
  if (project.video) {
    const embed = YouTubeEmbed({ url: project.video, title: project.title })
    if (embed) return embed
  }
  if (project.image) return <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="aspect-video w-full object-cover" />
  return (
    <div className="grid aspect-video place-items-center bg-gradient-to-br from-violet-950 via-[#101b43] to-sky-950">
      <div className="text-center p-4">
        <Code2 size={32} className="mx-auto text-sky-300" aria-hidden />
        <p className="mt-3 font-display text-xl font-bold text-white">{project.title}</p>
        <p className="mt-1 text-xs text-slate-400">Project preview</p>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <Reveal>
      <article className="glass lift h-full overflow-hidden">
        <ProjectMedia project={project} />
        <div className="p-6">
          <h3 className="text-xl font-bold leading-snug text-white">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
          {project.tools?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tools.map((tool) => <li key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{tool}</li>)}
            </ul>
          )}
          {project.features?.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Highlights</p>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label="Project highlights">
                {project.features.map((feature) => <li key={feature} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{feature}</li>)}
              </ul>
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            {project.liveUrl && <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white" href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ExternalLink size={15} /></a>}
            {project.repoUrl && <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white" href={project.repoUrl} target="_blank" rel="noreferrer">Source code <ExternalLink size={15} /></a>}
            {project.video && !isVideoFile(project.video) && !YouTubeEmbed({ url: project.video, title: project.title }) &&
              <a className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white" href={project.video} target="_blank" rel="noreferrer"><Play size={15} /> Watch video <ExternalLink size={15} /></a>}
          </div>
          {project.certificates?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {project.certificates.map((certificate) => (
                <a key={certificate.url} href={certificate.url} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-sky-300/50 hover:text-white">
                  <Award size={14} className="text-amber-300" />{certificate.title}<ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}

function EmptySection({ icon: Icon, title, text }) {
  return (
    <div className="glass flex items-start gap-4 p-5 md:p-6">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={20} aria-hidden /></span>
      <div><h3 className="font-semibold text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-400">{text}</p></div>
    </div>
  )
}

export default function Home() {
  const social = Object.entries(site.social).filter(([, url]) => url)
  const { hash, pathname } = useLocation()
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' })
  const hashPages = { '#home': 'home', '#about': 'about', '#skills': 'skills', '#projects': 'projects', '#certificates': 'certificates', '#education': 'education', '#experience': 'experience', '#publication': 'publication', '#contact': 'contact', '#awards': 'certificates' }
  const currentPage = pathname === '/' ? hashPages[hash] || 'home' : pathname.slice(1)

  const handleContactSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setFormStatus({ state: 'sending', message: 'Sending your message...' })

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      const result = await response.json()

      if (!response.ok || result.success === false) {
        throw new Error(result.message || 'Your message could not be sent.')
      }

      form.reset()
      setFormStatus({
        state: 'success',
        message: 'Message sent successfully. If this is your first submission, activate the form from the email sent to Jayesh.',
      })
    } catch (error) {
      setFormStatus({
        state: 'error',
        message: error.message || 'Unable to send the message. Please try the Email Me link instead.',
      })
    }
  }

  return (
    <>
      {currentPage === 'home' && <>
      <section id="home" className="relative scroll-mt-24 overflow-hidden py-6 md:py-8">
        <div
          aria-hidden
          className="home-background-image pointer-events-none absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url("${import.meta.env.BASE_URL}portfolio/home-background.png")`,
            backgroundPosition: 'center 38%',
          }}
        />
        <div aria-hidden className="home-background-overlay pointer-events-none absolute inset-0" />
        <div aria-hidden className="blob top-0 -left-40 h-96 w-96 bg-violet-700" />
        <div aria-hidden className="blob top-20 -right-36 h-96 w-96 bg-sky-700" />
        <div className="wrap relative grid items-center gap-8 md:grid-cols-[1.15fr_.85fr]">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.9)]" />
                {profile.availability}
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl leading-[1.06] font-bold md:text-6xl">
                Hi, I’m <span className="gradient-text">{profile.name.split(' ')[0]}.</span>
                <span className="mt-2 block text-white/95">{profile.headline}</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">{profile.intro}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2"><Code2 size={16} className="text-sky-300" />{profile.role}</span>
                <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-sky-300" />{profile.location}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/#projects" className="btn-primary">Explore my work <ArrowUpRight size={18} /></Link>
                <Link to="/#contact" className="btn-ghost">Get in touch</Link>
              </div>
              <Link to="/#about" className="mt-6 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-white">
                Scroll to explore <ArrowDown size={15} />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="mx-auto w-full max-w-md">
            <div className="glass relative overflow-hidden p-5 sm:p-6">
              <div aria-hidden className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-300">Portfolio · 2026</span>
                  <Code2 size={20} className="text-slate-500" />
                </div>
                {profile.photo
                  ? <div className="profile-orbit mx-auto mt-5" aria-label={`${profile.name} profile photo`}>
                    <div className="profile-orbit-ring" aria-hidden="true"><span /></div>
                    <div className="profile-photo-shell">
                      <img src={profile.photo} alt={profile.name} className="profile-photo" />
                    </div>
                  </div>
                  : <div className="profile-orbit mx-auto mt-5">
                    <div className="profile-orbit-ring" aria-hidden="true"><span /></div>
                    <div className="grid h-36 w-36 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-sky-500 font-display text-4xl font-bold text-white shadow-xl shadow-violet-950/40 sm:h-44 sm:w-44">
                      {profile.name.split(' ').map((part) => part[0]).join('')}
                    </div>
                  </div>}
                <div className="mt-4 text-center">
                  <h2 className="text-2xl font-bold">{profile.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-sky-300">{profile.role}</p>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{profile.homeSummary}</p>
                </div>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {profile.tools.slice(0, 6).map((tool) => (
                    <span key={tool} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap pb-3" aria-label="Portfolio at a glance">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {[
            [projects.length, projects.length === 1 ? 'Featured project' : 'Featured projects', Code2, '/#projects'],
            [profile.tools.length, 'Skills & tools', Sparkles, '/#skills'],
            [profile.certificates.length, 'Certificates', BookOpenCheck, '/#certificates'],
            [profile.education.length, 'Education milestones', GraduationCap, '/#education'],
          ].map(([value, label, Icon, href]) => (
            <Reveal key={label} className="h-full">
              <Link to={href} aria-label={`Open ${label}`} className="glass group flex h-full items-center gap-2 p-3 transition hover:-translate-y-1 hover:border-violet-300/40 hover:shadow-xl hover:shadow-violet-950/20 focus-visible:outline-2 focus-visible:outline-offset-3 sm:gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300 transition group-hover:bg-violet-500/25">
                  <Icon size={15} aria-hidden />
                </span>
                <div><p className="font-display text-xl font-bold text-white sm:text-2xl">{value}</p><p className="text-[11px] leading-tight text-slate-400 sm:text-xs">{label}</p></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      </>}

      {currentPage === 'about' && <section id="about" className="wrap flex min-h-[calc(100dvh-72px)] flex-col justify-center scroll-mt-24 py-10 md:py-12">
        <SectionTitle eyebrow="A little about me" title="Curious by nature. Builder by practice." text={profile.about} />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['01', 'Build with purpose', 'I like turning ideas into useful, straightforward digital experiences.'],
            ['02', 'Keep learning', 'Every project is a chance to explore a tool, solve a problem and improve.'],
            ['03', 'Share the process', 'This portfolio brings my projects, learning and milestones together.'],
          ].map(([number, title, text]) => (
            <Reveal key={number}><article className="glass h-full p-6"><p className="font-display text-sm font-bold text-violet-300">{number}</p><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p></article></Reveal>
          ))}
        </div>
      </section>}

      {currentPage === 'skills' && <section id="skills" className="flex min-h-[calc(100dvh-72px)] items-center scroll-mt-24 border-y border-white/5 bg-white/[0.02] py-10">
        <div className="wrap">
          <SectionTitle eyebrow="Skills & tools" title="My technical toolkit" text="Programming languages, frameworks, and tools I use across software development and problem-solving." />
          <div className="flex flex-wrap gap-3">
            {profile.tools.map((tool, index) => (
              <Reveal key={tool} delay={index * 0.04}><span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0c1230] px-4 py-3 text-sm font-semibold text-slate-200"><Code2 size={16} className="text-sky-300" />{tool}</span></Reveal>
            ))}
          </div>
        </div>
      </section>}

      {currentPage === 'projects' && <section id="projects" className="wrap min-h-[calc(100dvh-72px)] scroll-mt-24 py-16 md:py-20">
        <SectionTitle eyebrow="Selected work" title="Projects I’ve worked on" text="Featured projects, demos, and technical highlights." spacious />
        {projects.length ? (
          <div className="grid gap-6 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
        ) : (
          <EmptySection icon={Play} title="Projects and demo videos" text="This space is ready for your real projects. Add a description, tools, live or source link, screenshots, and a YouTube/Vimeo or MP4 demo video." />
        )}
      </section>}

      {currentPage === 'education' && <section id="education" className="flex min-h-[calc(100dvh-72px)] items-center scroll-mt-24 border-y border-white/5 bg-white/[0.02] py-8">
        <div className="wrap">
          <SectionTitle eyebrow="Learning path" title="Education" text="Formal education, courses and learning milestones." />
          {profile.education.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {profile.education.map((item) => (
                <article key={`${item.course}-${item.institute}`} className="glass p-6">
                  <p className="text-sm font-semibold text-sky-300">{item.year}</p>
                  <h3 className="mt-2 text-lg font-bold">{item.course}</h3>
                  <p className="mt-1 text-slate-400">{item.institute}</p>
                  {item.details && <p className="mt-3 text-sm text-slate-400">{item.details}</p>}
                </article>
              ))}
            </div>
          ) : <EmptySection icon={GraduationCap} title="Education details" text="Your qualification, school or college, and years can be added here when you’re ready to share them." />}
        </div>
      </section>}

      {currentPage === 'experience' && <section id="experience" className="wrap flex min-h-[calc(100dvh-72px)] flex-col justify-center scroll-mt-24 py-8">
        <SectionTitle eyebrow="Hands-on learning" title="Experience" text="Practical development training and project work." />
        <div className="grid gap-4 md:grid-cols-2">
          {profile.experience.map((item) => (
            <article key={`${item.title}-${item.organization}`} className="glass grid gap-4 overflow-hidden p-4 md:grid-cols-[minmax(0,1fr)_220px] md:items-center">
              <div>
                <p className="text-sm font-semibold text-sky-300">{item.organization} · {item.year}</p>
                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{item.details}</p>
              </div>
              {item.image && <a href={item.image} target="_blank" rel="noreferrer" aria-label={`View ${item.organization} internship certificate`}>
                <img src={item.image} alt={`${item.organization} internship certificate`} loading="lazy" className="max-h-40 w-full rounded-xl border border-white/10 object-cover object-top transition hover:opacity-90" />
              </a>}
            </article>
          ))}
        </div>
      </section>}

      {currentPage === 'publication' && <section id="publication" className="flex min-h-[calc(100dvh-72px)] items-center scroll-mt-24 border-y border-white/5 bg-white/[0.02] py-4">
        <div className="wrap">
          <SectionTitle eyebrow="Published research" title="Project publication" text="Research connected to the AI and IoT wildlife-intrusion project." />
          <div className="grid gap-5 md:grid-cols-2">
            <article className="glass overflow-hidden">
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Research paper</p>
                <h3 className="mt-2 text-lg leading-snug font-bold">{profile.publication.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{profile.publication.journal} · {profile.publication.published}</p>
              </div>
              <iframe
                src={`${profile.publication.paperUrl}#toolbar=0&navpanes=0`}
                title={`${profile.publication.title} paper preview`}
                loading="lazy"
                className="h-48 w-full border-y border-white/10 bg-white"
              />
              <div className="p-5">
                <a className="btn-primary" href={profile.publication.paperUrl} target="_blank" rel="noreferrer">Read full paper <ExternalLink size={16} /></a>
              </div>
            </article>
            <article className="glass overflow-hidden">
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Publication certificate</p>
                <h3 className="mt-2 text-lg leading-snug font-bold">Certificate of Publication</h3>
                <p className="mt-2 text-sm text-slate-400">{profile.publication.journal} · {profile.publication.published}</p>
              </div>
              <a href={profile.publication.certificateUrl} target="_blank" rel="noreferrer" aria-label="Open publication certificate"
                className="flex h-48 items-center justify-center border-y border-white/10 bg-white p-3">
                <img src={profile.publication.certificateUrl} alt="Certificate of publication from IJRAR" loading="lazy"
                  className="max-h-full max-w-full object-contain" />
              </a>
              <div className="p-5">
                <a className="btn-ghost" href={profile.publication.certificateUrl} target="_blank" rel="noreferrer">View certificate <Award size={16} /></a>
              </div>
            </article>
          </div>
        </div>
      </section>}

      {currentPage === 'certificates' && <section id="certificates" className="wrap min-h-[calc(100dvh-72px)] scroll-mt-24 py-8 md:py-10">
        <SectionTitle eyebrow="Milestones" title="Certificates & achievements" text="Awards, training and technical competition certificates." />
        {profile.certificates.length ? (
          <div className="space-y-8">
            {profile.certificates.filter((item) => item.featured).map((item) => (
              <article key={`${item.name}-${item.issuer}`} className="glass grid gap-5 overflow-hidden border-amber-300/30 bg-gradient-to-br from-amber-300/[0.08] via-white/[0.035] to-violet-500/[0.07] p-4 shadow-xl shadow-amber-950/10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:p-5">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-200">
                    <Trophy size={14} /> Featured · 2nd Prize
                  </p>
                  <h3 className="mt-3 text-xl leading-tight font-bold md:text-2xl">{item.name}</h3>
                  <p className="mt-1.5 text-sm font-semibold text-sky-300">{item.issuer}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{item.year}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.details}</p>
                  <a href={item.image} target="_blank" rel="noreferrer" className="btn-ghost mt-3 border-amber-300/25 text-amber-100 hover:bg-amber-300/10">View award certificate <ExternalLink size={15} /></a>
                </div>
                <a href={item.image} target="_blank" rel="noreferrer" aria-label="View the AI Art Battle second-place award photo"
                  className="group relative flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080b18] md:h-56">
                  <img src={item.image} alt="AI Art Battle second-place certificate and award plaque" loading="lazy"
                    className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.025]" />
                  <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-[#070b1f]/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">2nd Place ↗</span>
                </a>
              </article>
            ))}
            <div className="border-t border-white/10 pt-6">
              <h3 className="mb-5 text-2xl font-bold">More certificates & participation</h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {profile.certificates.filter((item) => !item.featured).map((item) => (
                  <article key={`${item.name}-${item.issuer}`} className="glass overflow-hidden">
                    <a href={item.image} target="_blank" rel="noreferrer" aria-label={`Open ${item.name}`}>
                      <img src={item.image} alt={item.name} loading="lazy" className="aspect-[4/3] w-full bg-white object-contain p-2 transition hover:opacity-90" />
                    </a>
                    <div className="p-5">
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">{item.issuer}{item.year ? ` · ${item.year}` : ''}</p>
                      <a href={item.image} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky-300 hover:text-white">View certificate <ExternalLink size={14} /></a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : <EmptySection icon={Award} title="Certificates will appear here" text="Add each certificate’s name, issuing organization, year and verification link so visitors can view the real credential." />}
      </section>}

      {currentPage === 'contact' && <section id="contact" className="flex min-h-[calc(100dvh-72px)] items-center scroll-mt-24 px-5 py-8">
        <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <div className="glass rounded-3xl border-violet-300/15 bg-gradient-to-br from-violet-950/70 via-[#111735] to-sky-950/60 p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Get in touch</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Let’s discuss opportunities and collaborations</h2>
            <p className="mt-3 text-sm text-slate-300">Send me a message and I’ll get back to you.</p>
            <form className="mt-6 grid gap-3 sm:grid-cols-2" onSubmit={handleContactSubmit}>
              <label className="text-sm font-medium text-slate-300">
                Your Name
                <input className="field" name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
              </label>
              <label className="text-sm font-medium text-slate-300">
                Your Email
                <input className="field" name="_replyto" type="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
              <label className="text-sm font-medium text-slate-300 sm:col-span-2">
                Subject
                <input className="field" name="subject" type="text" placeholder="What would you like to discuss?" required />
              </label>
              <label className="text-sm font-medium text-slate-300 sm:col-span-2">
                Your Message
                <textarea className="field min-h-24 resize-y" name="message" rows="3" placeholder="Write your message..." required />
              </label>
              <input type="hidden" name="_subject" value="New Portfolio Message" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value={`${site.url}/contact?sent=1`} />
              <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hidden" />
              <div className="sm:col-span-2">
                <button className="btn-primary" type="submit" disabled={formStatus.state === 'sending'}>
                  {formStatus.state === 'sending' ? 'Sending...' : 'Send Message'} <ArrowUpRight size={17} />
                </button>
                {formStatus.message && (
                  <p className={`mt-3 text-xs ${formStatus.state === 'error' ? 'text-red-300' : formStatus.state === 'success' ? 'text-emerald-300' : 'text-slate-400'}`} role="status" aria-live="polite">
                    {formStatus.message}
                  </p>
                )}
                {formStatus.state === 'idle' && <p className="mt-3 text-xs text-slate-400">Your message will be sent to Jayesh's email through the contact form.</p>}
              </div>
            </form>
          </div>
          <aside className="glass flex flex-col justify-center rounded-3xl p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Connect</p>
            <h3 className="mt-3 text-2xl font-bold">Other ways to reach me</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">I’m based in {profile.location}. You can also find me here.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.email && <a className="btn-primary" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`} target="_blank" rel="noreferrer">Email me <ArrowUpRight size={17} /></a>}
              {social.map(([label, url]) => <a key={label} className="btn-ghost" href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={16} /></a>)}
              {site.phone && <a className="btn-ghost" href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}><Phone size={16} /> {site.phone}</a>}
            </div>
          </aside>
        </div>
      </section>}
    </>
  )
}
