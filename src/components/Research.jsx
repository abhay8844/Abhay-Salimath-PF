import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import ScrambledTitle from './ui/ScrambledTitle';

const Research = () => {
  return (
    <section id="research" className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <ScrambledTitle as="h2" text="Research" style={{ textAlign: 'center' }} />
        
        <div className="glass" style={{ padding: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center', maxWidth: '800px', width: '100%' }}>
          <div style={{ padding: '1rem', background: 'rgba(181, 56, 255, 0.1)', borderRadius: '50%', color: 'var(--accent-purple)', alignSelf: 'center' }}>
            <BookOpen size={40} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Object Detection App for Visually Impaired</h3>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-neon)', marginBottom: '1.5rem' }}>Published in IRJMETS • First Author • 11/2025</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              Deployed a YOLOv8n model (TensorFlow Lite) on budget Android devices (2-4 GB RAM), achieving 15-20 FPS real-time inference fully offline, to provide audio-based object detection for visually impaired users. 
              Designed a smart feedback module with confidence thresholding, object prioritization, and rate-limited TTS announcements validated through usability testing with visually impaired individuals.
            </p>
            <button className="btn-outline" style={{ marginTop: '2rem' }}>Read Publication</button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Research;
