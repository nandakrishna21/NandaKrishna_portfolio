import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import { projects, experience, stackGroups, notes, profile, services, testimonials, builtAt } from '../data/portfolio'
import type { Project, Note } from '../data/portfolio'
import { ArrowUpRight, GitHub, X, ArrowRight, LinkedIn, Check, Copy } from './icons'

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

const categories = ['All', 'Full-Stack', 'AI / Agents', 'Backend'] as const
type Category = (typeof categories)[number]

export function Projects() {
  const [filter, setFilter] = useState<Category>('All')
  const [active, setActive] = useState<Project | null>(null)
  const filtered = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [active])

  return (
    <section className="section reveal" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <p className="section-label">01 / Projects</p>
        <div className="section-head-row">
          <div>
            <h2 className="section-title" id="projects-heading">Selected engineering work</h2>
            <p className="section-desc">Systems I've built end-to-end, with architecture notes and trade-offs.</p>
          </div>
          <div className="filters" role="tablist" aria-label="Project category filter">
            {categories.map(c => (
              <button key={c} role="tab" aria-selected={filter === c} className={`filter-btn ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="project-list">
          {filtered.map(p => (
            <article key={p.id} className="project-row">
              <button className="project-main" onClick={() => setActive(p)} aria-label={`Open details for ${p.name}`}>
                <div className="project-topline">
                  <div className="project-name-wrap">
                    <span className="project-index mono">{p.year}</span>
                    <h3 className="project-name">{p.name}</h3>
                    <span className="mono-tag">{p.category}</span>
                  </div>
                  <span className="project-open mono">details <ArrowRight size={13} /></span>
                </div>
                <p className="project-summary">{p.summary}</p>
                <div className="project-meta-grid">
                  <div className="meta-block">
                    <p className="meta-label">Problem</p>
                    <p className="meta-value">{p.problem}</p>
                  </div>
                  <div className="meta-block">
                    <p className="meta-label">Architecture</p>
                    <p className="meta-value">{p.architecture}</p>
                  </div>
                  <div className="meta-block">
                    <p className="meta-label">Impact / metrics</p>
                    <ul className="metric-list">
                      {p.metrics.map(m => <li key={m}>{m}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="project-footer">
                  <div className="tag-row">
                    {p.stack.map(s => <span key={s} className="mono-tag">{s}</span>)}
                  </div>
                </div>
              </button>
              <div className="project-links">
                {p.liveUrl && <a className="icon-link" href={p.liveUrl} target="_blank" rel="noreferrer noopener" aria-label={`${p.name} live demo`}>Live <ArrowUpRight size={13} /></a>}
                {p.repoUrl && <a className="icon-link" href={p.repoUrl} target="_blank" rel="noreferrer noopener" aria-label={`${p.name} source code`}><GitHub size={14} /> Source</a>}
              </div>
            </article>
          ))}
        </div>
      </div>

      {active && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`${active.name} details`} onClick={(e) => { if (e.target === e.currentTarget) setActive(null) }}>
          <div className="modal">
            <div className="modal-header">
              <div>
                <p className="modal-kicker mono">{active.category} / {active.year}</p>
                <h3 className="modal-title">{active.name}</h3>
                <p className="modal-summary">{active.summary}</p>
              </div>
              <button className="icon-btn close-btn" onClick={() => setActive(null)} aria-label="Close details"><X size={18} /></button>
            </div>
            <div className="modal-links">
              {active.liveUrl && <a className="btn" href={active.liveUrl} target="_blank" rel="noreferrer noopener">Live demo <ArrowUpRight size={13} /></a>}
              {active.repoUrl && <a className="btn" href={active.repoUrl} target="_blank" rel="noreferrer noopener"><GitHub size={14} /> Repository</a>}
            </div>
            <div className="modal-body">
              <div className="modal-section">
                <h4 className="modal-section-title">System architecture</h4>
                <ul className="detail-list">{active.details.architecture.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="modal-section">
                <h4 className="modal-section-title">Key decisions & trade-offs</h4>
                <ul className="detail-list">{active.details.decisions.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="modal-section">
                <h4 className="modal-section-title">What I would improve next</h4>
                <ul className="detail-list">{active.details.improvements.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="modal-section">
                <h4 className="modal-section-title">Stack</h4>
                <div className="tag-row">{active.stack.map(s => <span key={s} className="mono-tag">{s}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export function Experience() {
  return (
    <section className="section reveal" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <p className="section-label">03 / Experience</p>
        <h2 className="section-title" id="experience-heading">Experience</h2>
        <p className="section-desc">Roles where I shipped backend and AI systems, and improved real workflows.</p>
        <div className="exp-list">
          {experience.map(e => (
            <div key={e.role + e.company} className="exp-row">
              <div className="exp-left">
                <p className="exp-period mono">{e.period}</p>
                <p className="exp-location">{e.location}</p>
              </div>
              <div className="exp-right">
                <h3 className="exp-role">{e.role}</h3>
                <p className="exp-company">{e.company}</p>
                <ul className="exp-bullets">
                  {e.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Stack() {
  return (
    <section className="section reveal" id="stack" aria-labelledby="stack-heading">
      <div className="container">
        <p className="section-label">04 / Stack</p>
        <h2 className="section-title" id="stack-heading">Technical stack</h2>
        <p className="section-desc">Tools I use in production. Grouped by domain, not by arbitrary percentages.</p>
        <div className="stack-grid">
          {stackGroups.map(g => (
            <div key={g.label} className="stack-group">
              <h3 className="stack-label">{g.label}</h3>
              <ul className="stack-items">
                {g.items.map(item => <li key={item} className="stack-item">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Notes() {
  const [open, setOpen] = useState<Note | null>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <section className="section reveal" id="notes" aria-labelledby="notes-heading">
      <div className="container">
        <p className="section-label">05 / Notes</p>
        <h2 className="section-title" id="notes-heading">Engineering notes</h2>
        <p className="section-desc">Short write-ups on decisions, debugging, and patterns I use.</p>
        <div className="notes-list">
          {notes.map(n => (
            <button key={n.title} className="note-card" onClick={() => setOpen(n)}>
              <div className="note-top">
                <span className="mono-tag">{n.tag}</span>
                <span className="note-date mono">{n.date}</span>
              </div>
              <h3 className="note-title">{n.title}</h3>
              <p className="note-summary">{n.summary}</p>
              <span className="note-read mono">Read <ArrowRight size={13} /></span>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
          <div className="modal modal-note">
            <div className="modal-header">
              <div>
                <p className="modal-kicker mono">{open.tag} / {open.date}</p>
                <h3 className="modal-title">{open.title}</h3>
              </div>
              <button className="icon-btn close-btn" onClick={() => setOpen(null)} aria-label="Close note"><X size={18} /></button>
            </div>
            <div className="modal-body note-body">
              {open.content.map((p, i) => <p key={i} className="note-paragraph">{p}</p>)}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}


export function Services() {
  return (
    <section className="section reveal" id="services" aria-labelledby="services-heading">
      <div className="container">
        <p className="section-label">02 / Services</p>
        <h2 className="section-title" id="services-heading">What I build</h2>
        <p className="section-desc">Product-focused engineering across AI, backend, and full-stack web.</p>
        <div className="services-grid">
          {services.map(s => (
            <div className="service-card" key={s.title}>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="section reveal" id="proof" aria-labelledby="proof-heading">
      <div className="container">
        <p className="section-label">06 / Proof</p>
        <h2 className="section-title" id="proof-heading">Credibility</h2>
        <p className="section-desc">Teams and environments I've delivered work with.</p>
        <div className="proof-logos" aria-label="Worked with">
          <span className="proof-logos-label mono">worked with</span>
          <div className="proof-logo-row">
            {builtAt.map(b => <span className="proof-logo" key={b}>{b}</span>)}
          </div>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <blockquote className="testimonial-card" key={t.name}>
              <p className="testimonial-quote">“{t.quote}”</p>
              <footer className="testimonial-footer">
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-role mono">{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const { copied, copy } = useCopy(profile.email)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio inquiry from ${form.name || 'Visitor'}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json()
      if (res.ok && (data.success === 'true' || data.success === true || data.message)) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }
  return (
    <section className="section contact-section reveal" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <p className="section-label">07 / Contact</p>
          <h2 className="section-title" id="contact-heading">Let's build something real</h2>
          <p className="section-desc">Open to SDE and AI Engineering roles. I also take on backend/AI product work — reach out and I'll respond quickly.</p>
          <div className="contact-points">
            <span className="mono-tag">Available for roles</span>
            <span className="mono-tag">Freelance / contract</span>
            <span className="mono-tag">Remote / Hyderabad</span>
          </div>
          <div className="contact-direct">
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="contact-buttons">
              <button type="button" className="btn" onClick={copy}>
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy email'}
              </button>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer noopener"><GitHub size={15} /> GitHub</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener"><LinkedIn size={15} /> LinkedIn</a>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <label className="field">
            <span className="field-label">Name</span>
            <input className="field-input" name="name" autoComplete="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
          </label>
          <label className="field">
            <span className="field-label">Email</span>
            <input className="field-input" type="email" name="email" autoComplete="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
          </label>
          <label className="field">
            <span className="field-label">Message</span>
            <textarea className="field-input field-textarea" name="message" required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the role or project..." />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'} <ArrowRight size={14} />
            </button>
            <span className="form-note mono" role="status" aria-live="polite">
              {status === 'sent'
                ? "Message sent. I'll get back to you soon."
                : status === 'error'
                  ? <>Could not send. <a className="link-inline" href={`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio inquiry')}`}>Email me directly</a>.</>
                  : ''}
            </span>
          </div>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-left mono">© 2026 {profile.name}</p>
</div>
    </footer>
  )
}
