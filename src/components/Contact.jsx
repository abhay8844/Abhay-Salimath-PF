import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import ScrambledTitle from './ui/ScrambledTitle';
import GradientMenu from './ui/GradientMenu';

const Contact = () => {
  return (
    <section id="contact" className="section" style={{ alignItems: 'center', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '1rem', fontSize: '1.1rem' }}>
          Get In Touch
        </p>
        
        <ScrambledTitle as="h2" text="Let's Connect" style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--foreground)' }} />
        
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '3rem' }}>
          Open to discussing opportunities in AI/ML engineering, research collaborations, or innovative technology projects. Let's build something impactful together.
        </p>
        
        <GradientMenu />
      </motion.div>
    </section>
  );
};

export default Contact;
