import { useEffect, useState } from 'react';
import { chapters, profile } from '../data.js';

const jump = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = chapters.slice(1);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a className="brand" href="#hero" onClick={jump('hero')}>
        {profile.short}
        <span>.</span>
        {profile.last}
      </a>
      <nav aria-label="Main">
        <ul id="navList">
          {links.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={active === i + 1 ? 'is-on' : ''}
                onClick={(e) => {
                  jump(c.id)(e);
                  setOpen(false);
                }}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-actions">
        <a className="btn btn-ghost btn-sm" href={profile.resume} target="_blank" rel="noopener">
          Resume
        </a>
        <button
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navList"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

/** Bottom-left chapter counter + right-side chapter dots. */
export function Hud({ active, progress }) {
  return (
    <>
      <div className="hud" aria-hidden="true">
        <span className="hud-num">{String(active + 1).padStart(2, '0')}</span>
        <span className="hud-bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </span>
        <span className="hud-label">{chapters[active].label}</span>
      </div>
      <nav className="chapters" aria-label="Chapters">
        {chapters.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            onClick={jump(c.id)}
            className={active === i ? 'is-on' : ''}
            aria-label={c.label}
            aria-current={active === i ? 'true' : undefined}
          >
            <span className="ch-label">{c.label}</span>
            <span className="ch-dot" />
          </a>
        ))}
      </nav>
    </>
  );
}

/** Soft glowing cursor follower (pointer devices only). */
export function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100, hot: false });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e) => {
      const hot = !!e.target.closest?.('a, button, .hl-card, .exp-step');
      setPos({ x: e.clientX, y: e.clientY, hot });
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      className={`cursor ${pos.hot ? 'is-hot' : ''}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      aria-hidden="true"
    />
  );
}

export { jump };
