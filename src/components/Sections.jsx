import { useState } from 'react';
import { useReveal } from '../hooks.js';
import { jump } from './Chrome.jsx';
import { education, highlights, jobs, process, profile, stack, stats } from '../data.js';

function Eyebrow({ no, children }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-dot" />
      {no} <i>/</i> {children}
    </p>
  );
}

export function Hero() {
  const ref = useReveal({ threshold: 0.05 });
  return (
    <section id="hero" className="hero" ref={ref}>
      <div className="hero-copy">
        <p className="hero-title">{profile.role}</p>
        <h1 className="hero-name">
          <span className="line">{profile.short}</span>
          <span className="line grad">{profile.last}.</span>
        </h1>
        <p className="hero-tag">{profile.tagline}</p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#journey" onClick={jump('journey')}>
            See my journey
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        </div>
        <p className="hero-meta">
          <span className="live" /> Based in {profile.location} · Data Scientist at Google
        </p>
      </div>

      <ul className="stats">
        {stats.map((s, i) => (
          <li key={s.label} style={{ '--i': i }}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>

      <a className="scroll-cue" href="#stack" onClick={jump('stack')} aria-label="Scroll to stack">
        <span />
      </a>
    </section>
  );
}

export function Stack() {
  const ref = useReveal();
  return (
    <section id="stack" className="section" ref={ref}>
      <Eyebrow no="02">Stack</Eyebrow>
      <h2 className="section-title">
        The toolkit behind <span className="grad">the decisions.</span>
      </h2>
      <p className="section-lead">{profile.summary}</p>

      <div className="stack-grid">
        {stack.map((group, g) => (
          <div className="stack-group glass" key={group.title} style={{ '--c': group.color, '--g': g }}>
            <p className="stack-k">{group.title}</p>
            <div className="stack">
              {group.items.map((item, i) => (
                <span className="stack-word" key={item} style={{ '--i': i + g * 2 }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  const ref = useReveal();
  const [sel, setSel] = useState(0);
  const job = jobs[sel];

  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSel((s) => Math.min(jobs.length - 1, s + 1));
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    }
  };

  return (
    <section id="journey" className="section" ref={ref}>
      <Eyebrow no="03">Experience</Eyebrow>
      <h2 className="section-title">
        Thirteen years, <span className="grad">eight chapters.</span>
      </h2>
      <p className="section-lead">
        From risk reports at a bank, through seven roles growing analytics at Grab, to measuring marketing
        impact at Google.
      </p>

      <div className="exp">
        <ol className="exp-steps" role="tablist" aria-label="Roles" onKeyDown={onKey}>
          {jobs.map((j, i) => (
            <li key={j.role} role="presentation">
              <button
                role="tab"
                className={`exp-step ${i === sel ? 'is-on' : ''}`}
                aria-selected={i === sel}
                aria-controls="exp-panel"
                tabIndex={i === sel ? 0 : -1}
                style={{ '--ink': j.ink }}
                onClick={() => setSel(i)}
              >
                <span className="exp-dot" />
                <span className="exp-step-co">{j.company}</span>
                <span className="exp-step-role">{j.role}</span>
                <span className="exp-step-date">{j.dates}</span>
              </button>
            </li>
          ))}
        </ol>

        <article
          id="exp-panel"
          role="tabpanel"
          className="job-card"
          key={sel}
          style={{ '--ink': job.ink }}
        >
          <div className="job-head">
            <p className="job-co">{job.company}</p>
            <p className="job-date">{job.dates}</p>
          </div>
          <h3 className="job-role">{job.role}</h3>
          <p className="job-place">{job.place}</p>
          <ul className="job-points">
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="job-nav">
            <button type="button" onClick={() => setSel((s) => Math.max(0, s - 1))} disabled={sel === 0}>
              ← Newer
            </button>
            <span>
              {String(sel + 1).padStart(2, '0')} / {String(jobs.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setSel((s) => Math.min(jobs.length - 1, s + 1))}
              disabled={sel === jobs.length - 1}
            >
              Older →
            </button>
          </div>
        </article>
      </div>

      <div className="edu">
        {education.map((e) => (
          <div className="edu-item glass" key={e.school}>
            <span className="edu-years">{e.years}</span>
            <strong>{e.school}</strong>
            <span>{e.degree}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function HighlightCard({ h, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <article className="hl-card" style={{ '--i': i }} onPointerMove={onMove}>
      <div className="hl-top">
        <span className="hl-no">{h.no}</span>
        <span className="hl-org">{h.org}</span>
      </div>
      <h3>{h.title}</h3>
      <p>{h.body}</p>
      <ul className="hl-tags">
        {h.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

export function Highlights() {
  const ref = useReveal();
  return (
    <section id="work" className="section" ref={ref}>
      <Eyebrow no="04">Highlights</Eyebrow>
      <h2 className="section-title">
        Selected <span className="grad">work.</span>
      </h2>
      <p className="section-lead">Six pieces of work from Google and Grab that show how I use data.</p>
      <div className="hl-grid">
        {highlights.map((h, i) => (
          <HighlightCard h={h} i={i} key={h.no} />
        ))}
      </div>
    </section>
  );
}

export function Process() {
  const ref = useReveal();
  return (
    <section id="process" className="section" ref={ref}>
      <Eyebrow no="05">Process</Eyebrow>
      <h2 className="section-title">
        How I go from <span className="grad">question to decision.</span>
      </h2>
      <ol className="proc">
        {process.map((p, i) => (
          <li key={p.step} style={{ '--i': i }}>
            <span className="proc-no">{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.step}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const ref = useReveal();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact" ref={ref}>
      <Eyebrow no="06">Contact</Eyebrow>
      <h2 className="contact-title">
        Let’s find
        <br />
        the signal.
      </h2>
      <p className="contact-lead">
        Open to conversations about data science, experimentation and growth analytics. The fastest way to
        reach me is email.
      </p>
      <div className="contact-links">
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
        <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener">
          LinkedIn ↗
        </a>
        <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener">
          Resume (PDF) ↗
        </a>
      </div>
      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
      </footer>
    </section>
  );
}
