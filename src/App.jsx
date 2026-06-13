import { useEffect } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';

function App() {
  const { siteName, hero, about, skills, experience, projects, education, certifications, contact, pageTitle } = portfolioData;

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
        <Hero name={hero.name} role={hero.role} intro={hero.intro} avatar={hero.avatar} phone={hero.phone} />
        <About summary={about.summary} focus={about.focus} />
        <Skills groups={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <Education education={education} />
        <Certifications certifications={certifications} />
        <Contact
          email={contact.email}
          phone={contact.phone}
          linkedIn={contact.linkedIn}
          subtitle={contact.subtitle}
        />
      </main>
    </>
  );
}

export default App;
