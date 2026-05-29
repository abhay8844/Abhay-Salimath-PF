import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ScrambledTitle from './ui/ScrambledTitle';

const FloatingObject = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#1e9df1" wireframe opacity={0.5} transparent emissive="#1e9df1" emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
};

const Home = () => {
  return (
    <section id="home" className="section" style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingObject />
        </Canvas>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <ScrambledTitle 
            as="h1"
            text="Abhay Salimath"
            style={{ fontSize: '4.5rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '4px', color: 'var(--foreground)' }}
          />
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 3rem' }}>
            Final-year B.E. Computer Science student passionate about Python, AI/ML, and building impactful software. Seeking to reduce manual effort and improve user accessibility through AI.
          </p>

          <a href="#projects" className="btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            Discover My Work
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 1, color: 'var(--accent-neon)' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={40} />
      </motion.div>
    </section>
  );
};

export default Home;
