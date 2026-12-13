import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import FeaturedProjects from './components/FeaturedProjects.jsx';
import MoreWork from './components/MoreWork.jsx';
import Gallery from './components/Gallery.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import ProjectPage from './components/ProjectPage.jsx';
import { projects } from './data/projects.js';

// Hash routing (#/project/slug) keeps project pages working on GitHub Pages,
// including when someone refreshes or opens a shared link.
function readRoute() {
  const match = window.location.hash.match(/^#\/project\/([\w-]+)/);
  return match ? match[1] : null;
}

function readTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
  } catch {
    // storage unavailable; fall through to system preference
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [slug, setSlug] = useState(readRoute);
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const onHash = () => {
      setSlug(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const project = slug ? projects.find((p) => p.slug === slug) : null;
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <Nav onProjectPage={Boolean(project)} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        {project ? (
          <ProjectPage project={project} />
        ) : (
          <>
            <Hero />
            <About />
            <FeaturedProjects />
            <MoreWork />
            <Gallery />
            <Experience />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Purna Ganji · Built with React</div>
      </footer>
    </>
  );
}
