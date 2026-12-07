import DataField from './components/DataField.jsx';
import { Cursor, Hud, Nav } from './components/Chrome.jsx';
import { Contact, Hero, Highlights, Journey, Process, Stack } from './components/Sections.jsx';
import { useActiveSection } from './hooks.js';
import { chapters } from './data.js';

const ids = chapters.map((c) => c.id);

export default function App() {
  const { active, progress } = useActiveSection(ids);

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <DataField />
      <div className="grain" aria-hidden="true" />
      <Cursor />

      <div className="site is-entered">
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
