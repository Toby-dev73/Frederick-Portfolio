import { useEffect, useState } from 'react';
import DataField from './components/DataField.jsx';
import Loader from './components/Loader.jsx';
import { Cursor, Hud, Nav } from './components/Chrome.jsx';
import { Contact, Hero, Highlights, Journey, Process, Stack } from './components/Sections.jsx';
import { useActiveSection } from './hooks.js';
import { chapters } from './data.js';

const ids = chapters.map((c) => c.id);
const SEEN_KEY = 'fh-intro-seen';

export default function App() {
  const [entered, setEntered] = useState(() => sessionStorage.getItem(SEEN_KEY) === '1');
  const { active, progress } = useActiveSection(ids);

  useEffect(() => {
    document.body.classList.toggle('is-locked', !entered);
    if (entered) sessionStorage.setItem(SEEN_KEY, '1');
  }, [entered]);

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <DataField />
      <div className="grain" aria-hidden="true" />
      <Cursor />

      {!entered && <Loader onDone={() => setEntered(true)} />}

      <div className={`site ${entered ? 'is-entered' : ''}`} aria-hidden={!entered}>
        <Nav active={active} />
        <Hud active={active} progress={progress} />
        <main>
          <Hero />
          <Stack />
          <Journey />
          <Highlights />
          <Process />
          <Contact />
        </main>
      </div>
    </>
  );
}
