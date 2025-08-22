import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './HeroGlitch.css';

const lines = [
  "Équipe-toi.",
  "Entre dans l'arène.",
  "Deviens le joueur que personne n'arrête."
];

const mockupUrl = "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80"; // À remplacer par un vrai mockup produit si besoin

export default function HeroImmersive() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(() => setVisibleLines(visibleLines + 1), 1200);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-12"
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0a1a2f 100%)",
        fontFamily: 'Orbitron, Syne, sans-serif',
      }}
    >
      {/* Effet de fumée/particules SVG */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg width="100%" height="100%" className="w-full h-full" style={{ opacity: 0.18 }}>
          <filter id="smoke">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="8" />
            <feDisplacementMap in2="SourceGraphic" in="SourceGraphic" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <rect width="100%" height="100%" fill="#0a1a2f" filter="url(#smoke)" />
        </svg>
        {/* Particules animées */}
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-brand-accent"
            style={{
              width: 8 + (i % 3) * 6,
              height: 8 + (i % 3) * 6,
              left: `${10 + (i * 5) % 80}%`,
              top: `${10 + (i * 13) % 80}%`,
              opacity: 0.18 + (i % 4) * 0.07,
              filter: 'blur(2px)',
              zIndex: 1,
            }}
            animate={{
              y: [0, (i % 2 === 0 ? -30 : 30), 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
            }}
            transition={{ duration: 8 + (i % 5), repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
          />
        ))}
      </div>
      {/* Texte animé */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[40vh] w-full max-w-2xl mx-auto mt-12">
        {lines.map((line, idx) => (
          <motion.h1
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={visibleLines > idx ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-brand-light text-center mb-2 font-orbitron drop-shadow-lg"
            style={{
              letterSpacing: '0.04em',
              textShadow: '0 2px 16px #D7000044',
            }}
          >
            {line}
          </motion.h1>
        ))}
      </div>
      {/* Bouton néon */}
      <motion.a
        href="#products"
        className="relative z-10 mt-8 mb-8 px-10 py-4 rounded-lg text-xl font-bold font-sans text-white bg-brand-accent shadow-lg shadow-red-500/30 animate-glow hover:bg-red-700 transition-all duration-300"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.97 }}
        style={{
          boxShadow: '0 0 32px 8px #D70000, 0 0 8px 2px #fff',
          textShadow: '0 0 8px #fff',
        }}
      >
        Découvrir la boutique
      </motion.a>
      {/* Mockup joueur mobile */}
      <motion.div
        className="relative z-10 flex justify-center items-center mt-2"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.5 }}
      >
        <img
          src={mockupUrl}
          alt="Joueur mobile en action avec accessoires gaming"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl border-4 border-brand-accent/40 bg-black/60"
          style={{ objectPosition: 'center 60%' }}
        />
      </motion.div>
    </section>
  );
} 