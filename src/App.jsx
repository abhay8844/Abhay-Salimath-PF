import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Research from './components/Research';
import Skills from './components/Skills';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <div className="bg-grid"></div>
      <div className="glow-orb" style={{ top: '10%', left: '-10%' }}></div>
      <div className="glow-orb" style={{ top: '40%', right: '-10%' }}></div>
      <div className="glow-orb" style={{ bottom: '10%', left: '20%' }}></div>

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

      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
        <p>© {new Date().getFullYear()} Abhay Salimath.</p>
      </footer>
    </>
  );
}

export default App;
