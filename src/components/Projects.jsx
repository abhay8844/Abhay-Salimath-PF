import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';
import ScrambledTitle from './ui/ScrambledTitle';

const projects = [
  {
    id: 1,
    title: 'Desktop Ai Assistant',
    description: 'Achieved sub-2-second average voice-to-response latency. Reduced user lookup friction for daily tasks by combining voice and text command interfaces.',
    tech: ['Python', 'Flask', 'Web Speech API', 'WolframAlpha', 'Wikipedia API'],
    github: 'https://github.com/abhay8844/Zira-AI',
    demo: '#'
  },
  {
    id: 2,
    title: 'Vision Assist',
    description: 'Enabled real-time surroundings recognition for visually impaired users by building an Android app with an on-device object-detection model. Achieved functional inference on mid-range devices.',
    tech: ['Kotlin', 'Android Studio', 'TensorFlow Lite', 'Ultralytics'],
    github: 'https://github.com/abhay8844/VisionAssist',
    demo: '#'
  },
  {
    id: 3,
    title: 'Markitdown',
    description: 'A robust markdown converter tool designed to convert various document formats (such as PDF, DOCX, XLSX, and HTML) into clean, structured Markdown. Built to streamline document processing workloads.',
    tech: ['Python', 'Markdown', 'Document Parsing', 'CLI'],
    github: 'https://github.com/abhay8844/markitdown-converter',
    demo: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <ScrambledTitle as="h2" text="Featured AI/ML Projects" style={{ textAlign: 'center' }} />
        
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              className="glass"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(29, 161, 242, 0.2)' }}
            >
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{project.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto', paddingTop: '1rem' }}>
                {project.tech.map(t => (
                  <span key={t} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--accent-neon)', borderRadius: '20px' }}>
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <a href={project.github} className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}><Code size={18}/> Code</a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
