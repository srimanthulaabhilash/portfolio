import { useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';

function App() {
  const { siteName, hero, about, skills, projects, contact, pageTitle } = portfolioData;

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <>
      <div className="bgGlow" aria-hidden="true" />
      <a href="#hero" className="sr-only">
        Skip to main content
      </a>
      <Navbar siteName={siteName} />
      <main>
        <Hero name={hero.name} role={hero.role} intro={hero.intro} avatar={hero.avatar} />
        <About summary={about.summary} focus={about.focus} />
        <Skills groups={skills} />
        <Projects projects={projects} />
        <Contact
          email={contact.email}
          linkedIn={contact.linkedIn}
          subtitle={contact.subtitle}
        />
      </main>
    </>
  );
}

export default App;
