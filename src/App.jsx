import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Research from './components/Research';
import Skills from './components/Skills';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import BeamsBackground from './components/ui/BeamsBackground';

function App() {
  return (
    <>
      <BeamsBackground />

      <Navbar />
      
      <main>
        <Home />
        <Projects />
        <Experience />
        <Research />
        <Skills />
        <ResumeSection />
        <Contact />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)', paddingBottom: '6rem' }}>
        <p>© {new Date().getFullYear()} Abhay Salimath.</p>
      </footer>
    </>
  );
}

export default App;
