import { useEffect, useRef, useState } from 'react';
import { profile } from '../data.js';

const HOLD_MS = 900;
const CIRC = 2 * Math.PI * 96;

/** Intro gate: counts to 100%, then press & hold (or click / Enter) to open. */
export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [hold, setHold] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const holdStart = useRef(0);
  const holdRaf = useRef(0);
  const ready = pct >= 100;

  useEffect(() => {
    let raf;
    const start = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur);
      setPct(Math.round((1 - Math.pow(1 - k, 3)) * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const finish = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onDone, 700);
  };

  const startHold = () => {
    if (!ready || leaving) return;
    holdStart.current = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - holdStart.current) / HOLD_MS);
      setHold(k);
      if (k >= 1) finish();
      else holdRaf.current = requestAnimationFrame(step);
    };
    holdRaf.current = requestAnimationFrame(step);
  };

  const endHold = () => {
    cancelAnimationFrame(holdRaf.current);
    if (!leaving) setHold(0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (ready && (e.key === 'Enter' || e.key === 'Escape')) finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const ring = ready ? hold : pct / 100;

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} role="dialog" aria-modal="true" aria-label="Intro">
      <button
        type="button"
        className={`ld-ring ${ready ? 'is-ready' : ''}`}
        onPointerDown={startHold}
        onPointerUp={endHold}
        onPointerLeave={endHold}
        onDoubleClick={finish}
        onContextMenu={(e) => e.preventDefault()}
        disabled={!ready}
        aria-label="Press and hold to enter, or press Enter"
      >
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <defs>
            <linearGradient id="ldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="0.5" stopColor="#60a5fa" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle cx="110" cy="110" r="96" className="ld-track" />
          <circle
            cx="110"
            cy="110"
            r="96"
            className="ld-fill"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - ring)}
          />
        </svg>
        <span className="ld-pct">{String(pct).padStart(3, '0')}%</span>
      </button>
      <p className="ld-hint">{ready ? 'Press & hold to enter' : 'Loading the data'}</p>
      <p className="ld-sub">
        {profile.name} <span>·</span> {profile.role}
      </p>
      {ready && (
        <button type="button" className="ld-skip" onClick={finish}>
          Skip intro
        </button>
      )}
    </div>
  );
}
