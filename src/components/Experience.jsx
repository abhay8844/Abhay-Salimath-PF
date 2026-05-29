import { motion } from 'framer-motion';
import ScrambledTitle from './ui/ScrambledTitle';

const experiences = [
  {
    id: 1,
    role: 'AI Intern',
    company: 'Edutainer',
    period: '02/2026 - Present',
    description: 'Improved student engagement by developing AI-assisted learning content modules, as measured by a reduction in average task-completion time, by integrating Python-based NLP pipelines into the platform.'
  },
  {
    id: 2,
    role: 'Software Intern',
    company: 'Uilatech',
    period: '03/2023 - 08/2023',
    description: 'Reduced manual data-processing time by approximately 30% across two internal projects by writing reusable Python utilities to automate data extraction. Increased delivery speed for client demos by contributing to front-end feature builds.'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <ScrambledTitle as="h2" text="Experience" style={{ textAlign: 'center' }} />
        
        <div style={{ position: 'relative', marginTop: '3rem', paddingLeft: '2rem', borderLeft: '2px solid var(--accent-purple)', maxWidth: '800px', width: '100%', display: 'flex', flexDirection: 'column' }}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              style={{ position: 'relative', marginBottom: '3rem' }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              {/* Timeline dot */}
              <div style={{ 
                position: 'absolute', 
                left: '-2rem', 
                transform: 'translateX(-50%)', 
                width: '1rem', 
                height: '1rem', 
                background: 'var(--accent-neon)', 
                borderRadius: '50%',
                boxShadow: '0 0 10px var(--accent-neon)'
              }} />
              
              <div className="glass" style={{ padding: '1.5rem 2rem' }}>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)' }}>{exp.role}</h3>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{exp.company} | {exp.period}</h4>
                <p style={{ color: 'var(--text-muted)' }}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
