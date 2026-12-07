# Frederick Ho — Portfolio

Personal portfolio for Frederick Kah Keong Ho, Senior Data Scientist. Built with React 19 and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Edit content

All text (profile, experience, highlights, skills, process, education) lives in
[`src/data.js`](src/data.js). The resume PDF is served from `public/resume/`.

## Structure

- `src/App.jsx`: page shell, intro gate, scroll tracking
- `src/components/Loader.jsx`: percentage loader with press-and-hold entry
- `src/components/DataField.jsx`: animated canvas background of linked data points
- `src/components/Chrome.jsx`: nav, chapter HUD, cursor
- `src/components/Sections.jsx`: Hero, Stack, Experience, Highlights, Process, Contact
- `src/styles.css`: design tokens and all styles
