import React from 'react';
import { motion } from 'framer-motion';
// We use react-icons to get real brand logos
import { FaGithub, FaRobot } from 'react-icons/fa';
import { SiPython, SiPytorch, SiTensorflow, SiScikitlearn, SiOpencv, SiFastapi, SiFlask, SiHuggingface } from 'react-icons/si';
import ScrambledTitle from './ui/ScrambledTitle';

const skills = [
  { name: 'Python', icon: SiPython },
  { name: 'PyTorch', icon: SiPytorch },
  { name: 'TensorFlow', icon: SiTensorflow },
  { name: 'Scikit-Learn', icon: SiScikitlearn },
  { name: 'Prompt Engineering', icon: FaRobot },
  { name: 'TFLite', icon: SiTensorflow },
  { name: 'OpenCV', icon: SiOpencv },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Flask', icon: SiFlask },
  { name: 'Hugging Face', icon: SiHuggingface },
  { name: 'GitHub', icon: FaGithub }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <ScrambledTitle 
            as="h2" 
            text="Skills & Technologies" 
            style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-main)', textTransform: 'none' }}
          />
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Proficient in modern AI/ML frameworkss
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', 
          gap: '1rem', 
          width: '100%', 
          maxWidth: '1200px' 
        }}>
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div 
                key={skill.name}
                style={{ 
                  background: 'rgba(10, 15, 25, 0.6)', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '12px',
                  padding: '1.5rem', 
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  cursor: 'pointer'
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ 
                  y: -4 
                }}
                viewport={{ once: true }}
                transition={{ delay: (index % 10) * 0.05, duration: 0.4 }}
              >
                <div style={{ color: 'var(--accent-neon)', display: 'flex', justifyContent: 'center', fontSize: '2rem' }}>
                  <IconComponent />
                </div>
                <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: '500', textAlign: 'center' }}>
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
