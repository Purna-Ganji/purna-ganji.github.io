import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Results from './components/Results.jsx';
import Education from './components/Education.jsx';
import Gallery from './components/Gallery.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import ProjectPage from './components/ProjectPage.jsx';
import Presentations from './components/Presentations.jsx';
import References from './components/References.jsx';
import GisPage from './components/GisPage.jsx';
import { projects } from './data/projects.js';

// Hash routing (#/project/slug) keeps project pages working on GitHub Pages,
// including when someone refreshes or opens a shared link.
function readRoute() {
  const match = window.location.hash.match(/^#\/project\/([\w-]+)/);
  return match ? match[1] : null;
}

// #/gis shows the GIS projects page; #/gis/<id> jumps to one project on it.
function readGis() {
  const match = window.location.hash.match(/^#\/gis(?:\/([\w-]+))?/);
  return match ? { target: match[1] || null } : null;
}

export default function App() {
  const [slug, setSlug] = useState(readRoute);
  const [gis, setGis] = useState(readGis);

  useEffect(() => {
    const onHash = () => {
      setSlug(readRoute());
      setGis(readGis());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const project = slug ? projects.find((p) => p.slug === slug) : null;

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <Nav onProjectPage={Boolean(project || gis)} />
      <main id="main" tabIndex={-1}>
        {project ? (
          <ProjectPage project={project} />
        ) : gis ? (
          <GisPage target={gis.target} />
        ) : (
          <>
            <Hero />
            <About />
            <Results />
            <Experience />
            <Education />
            <Presentations />
            <Projects />
            <Gallery />
            <Skills />
            <References />
            <Contact />
          </>
        )}
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Purna Ganji</div>
      </footer>
    </>
  );
}
