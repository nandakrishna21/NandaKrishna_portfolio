import { useEffect, useState } from 'react'
import { profile, proof } from './data/portfolio'
import { Projects, Experience, Stack, Notes, Services, Testimonials, Contact, Footer } from './components/Sections'
import { ArrowUpRight, Mail, GitHub, LinkedIn, Sun, Moon, Copy, Check, MapPin, FileText } from './components/icons'
import './app.css'

type Theme = 'dark' | 'light'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('theme')
    return stored === 'light' ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme(t => (t === 'dark' ? 'light' : 'dark')) }
}

function useCopy(text: string) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta)
    }
    setCopied(true); window.setTimeout(() => setCopied(false), 1600)
  }
  return { copied, copy }
}

function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const { copied, copy } = useCopy(email)
  return (
    <button type="button" onClick={copy} className={`btn ${className}`} aria-label="Copy email address">
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy email'}
    </button>
  )
}

const navItems = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Stack', href: '#stack', id: 'stack' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export default function App() {
  const { theme, toggle } = useTheme()
  const [active, setActive] = useState('')

  useEffect(() => {
    const ids = navItems.map(n => n.id)
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.12 })
    nodes.forEach(n => obs.observe(n))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="app">
      <a className="skip-link" href="#top">Skip to content</a>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="nav-brand" aria-label="Home">
            <span className="nav-mark">NK</span>
            <span className="nav-name">{profile.name}</span>
          </a>
          <div className="nav-right">
            <nav className="nav-links" aria-label="Primary">
              {navItems.map(i => (
                <a key={i.href} href={i.href} className={`nav-link ${active === i.id ? 'active' : ''}`} aria-current={active === i.id ? 'true' : undefined}>{i.label}</a>
              ))}
            </nav>
            <button type="button" className="theme-toggle" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="container hero-layout">
            <div className="hero-main">
              <p className="hero-label">
                <span className="avail-dot" aria-hidden="true" />
                {profile.availability}
              </p>
              <h1 className="hero-name">{profile.name}</h1>
              <p className="hero-title">{profile.title}</p>
              <p className="hero-meta"><MapPin size={14} /><span>{profile.location}</span></p>
              <div className="hero-summary">
                {profile.summary.map((line) => <p key={line}>{line}</p>)}
              </div>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contact"><Mail size={15} /> Hire / Contact</a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer noopener"><GitHub size={15} /> GitHub <ArrowUpRight size={13} /></a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener"><LinkedIn size={15} /> LinkedIn <ArrowUpRight size={13} /></a>
                <CopyEmail email={profile.email} className="btn-ghost" />
                <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer noopener"><FileText size={15} /> Resume (PDF)</a>
              </div>
              <div className="proof-strip" aria-label="Key proof points">
                {proof.map(p => (
                  <div className="proof-item" key={p.label}>
                    <span className="proof-value">{p.value}</span>
                    <span className="proof-label">{p.label}</span>
                  </div>
                ))}
              </div>
              <div className="terminal" aria-label="Terminal profile">
                <div className="terminal-bar">
                  <div className="terminal-dots" aria-hidden="true"><span /><span /><span /></div>
                  <span className="terminal-title">nanda@portfolio:~</span>
                  <span className="terminal-pill">zsh</span>
                </div>
                <div className="terminal-body">
                  <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd">whoami</span></div>
                  <div className="t-out">Nanda Krishna Talari — AI Engineer / Backend &amp; LLM Systems</div>
                  <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd">cat focus.txt</span></div>
                  <div className="t-out">RAG pipelines · agentic workflows · FastAPI backends · multi-LLM orchestration</div>
                  <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd">ls projects/</span></div>
                  <div className="t-out t-accent">jarvis/&nbsp;&nbsp;careerprep-hub/&nbsp;&nbsp;rag-agent-api/</div>
                  <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd">echo $STATUS</span></div>
                  <div className="t-out t-success">open_to_sde_and_ai_engineering_roles</div>
                  <div className="t-line"><span className="t-prompt">$</span><span className="t-cursor" aria-hidden="true" /></div>
                </div>
              </div>
            </div>
            <div className="hero-photo-wrap">
              <div className="hero-photo-frame">
                <img src={profile.photo} alt={`${profile.name} portrait`} className="hero-photo" width="640" height="800" loading="eager" decoding="async" />
              </div>
              <div className="hero-spec" aria-label="Quick profile">
                <div className="spec-row"><span className="spec-k">role</span><span className="spec-v">AI / Backend Engineer</span></div>
                <div className="spec-row"><span className="spec-k">focus</span><span className="spec-v">RAG, Agents, APIs</span></div>
                <div className="spec-row"><span className="spec-k">status</span><span className="spec-v spec-live"><span className="spec-dot" />open to roles</span></div>
              </div>
            </div>
          </div>
        </section>

        <Projects />
        <Services />
        <Experience />
        <Stack />
        <Notes />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
