import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';

const ResumeSection = () => {
  return (
    <section id="resume" className="section" style={{ alignItems: 'center' }}>
      <motion.div
        className="glass"
        style={{ padding: '4rem', textAlign: 'center', maxWidth: '800px', width: '100%' }}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ padding: '1.5rem', background: 'rgba(255, 0, 127, 0.1)', borderRadius: '50%', color: 'var(--accent-pink)' }}>
            <FileText size={48} />
          </div>
        </div>
        
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(90deg, var(--text-main), var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          My Full Resume
        </h2>
        
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Get a comprehensive overview of my career, education, and technical expertise. 
          Available in PDF format for offline viewing and printing.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/Abhay_Salimath_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            <Eye size={20} /> View PDF
          </a>
          <a href="/Abhay_Salimath_Resume.pdf" download="Abhay_Salimath_Resume.pdf" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            <Download size={20} /> Download PDF
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default ResumeSection;
