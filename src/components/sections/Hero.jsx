import React, { useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Gamepad2 } from 'lucide-react';
import './HeroGlitch.css';

const particles = Array.from({ length: 12 });

const Hero = () => {
  const heroRef = useRef(null);
  const [parallax, setParallax] = React.useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleExploreClick = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Parallax handler - réduit sur mobile
  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 à 1
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  };

  // Animation d'apparition
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.2 * i, duration: 0.8, ease: 'easeOut' },
    }),
  };

  // Animation du halo
  const haloVariants = {
    animate: {
      scale: [1, 1.15, 1],
      opacity: [0.5, 0.8, 0.5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  // Animation des particules
  const particleVariants = {
    animate: (i) => ({
      x: [0, Math.sin(i) * 60, 0],
      y: [0, Math.cos(i) * 60, 0],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 6 + (i % 4),
        repeat: Infinity,
        delay: i * 0.3,
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={!isMobile ? handleMouseMove : undefined}
      onMouseLeave={!isMobile ? () => setParallax({ x: 0, y: 0 }) : undefined}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black select-none"
      style={{ 
        perspective: isMobile ? 'none' : 1200,
        backgroundColor: isMobile ? '#0a0a0a' : 'transparent'
      }}
    >
      {/* Test de couleur de fond pour mobile */}
      {isMobile && (
        <div className="absolute inset-0 bg-gradient-to-br from-red-800 via-gray-800 to-black z-0" />
      )}

      {/* Image de fond avec zoom parallax et overlay */}
      <HeroBgParallax />

      {/* Lueurs rouges sombres en profondeur */}
      <motion.div
        className="pointer-events-none absolute left-0 bottom-0 w-1/2 h-1/3 z-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 80%, rgba(215,0,0,0.25) 0%, transparent 80%)',
          filter: 'blur(40px)',
        }}
        animate={{ opacity: [0.7, 0.4, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-0 bottom-0 w-1/2 h-1/3 z-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 90%, rgba(215,0,0,0.18) 0%, transparent 80%)',
          filter: 'blur(60px)',
        }}
        animate={{ opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 w-1/3 h-1/4 z-0 -translate-x-1/2"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(215,0,0,0.10) 0%, transparent 80%)',
          filter: 'blur(50px)',
        }}
        animate={{ opacity: [0.3, 0.15, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Halo lumineux animé */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
        style={{ width: 420, height: 420 }}
        variants={haloVariants}
        animate="animate"
      >
        <div className="w-full h-full rounded-full bg-brand-accent blur-3xl opacity-60" />
      </motion.div>

      {/* Particules animées */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute z-20 rounded-full bg-brand-accent opacity-60 pointer-events-none"
          style={{
            width: 10 + (i % 3) * 6,
            height: 10 + (i % 3) * 6,
            left: `calc(50% + ${Math.sin(i) * 180}px)`,
            top: `calc(50% + ${Math.cos(i) * 180}px)`,
            filter: 'blur(2px)',
          }}
          custom={i}
          variants={particleVariants}
          animate="animate"
        />
      ))}

      <div className="relative z-30 text-center px-4 flex flex-col items-center justify-center min-h-[50vh] md:min-h-[60vh]">
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            x: isMobile ? 0 : parallax.x * 10,
            y: isMobile ? 0 : parallax.y * 10,
            willChange: 'transform',
          }}
          className="mb-2"
        >
          <span className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-brand-light font-orbitron tracking-wider text-shadow block relative">
            <span className="glitch" data-text="GAMPLAY">GAMPLAY</span>
          </span>
        </motion.div>
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            x: isMobile ? 0 : parallax.x * 16,
            y: isMobile ? 0 : parallax.y * 16,
            willChange: 'transform',
          }}
          className="mb-8"
        >
          <span className="text-2xl md:text-4xl font-bold font-sans text-brand-light flex items-center justify-center gap-2">
            Équipe-toi. Joue. Domine.
          </span>
        </motion.div>
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{
            x: isMobile ? 0 : parallax.x * 8,
            y: isMobile ? 0 : parallax.y * 8,
            willChange: 'transform',
          }}
          className="mt-12"
        >
          <Button
            onClick={handleExploreClick}
            className="magnetic-button bg-brand-accent text-white font-bold py-2 px-4 md:py-4 md:px-10 rounded-lg text-base md:text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 animate-glow"
            size="lg"
          >
            <Gamepad2 className="mr-2 md:mr-3 h-4 w-4 md:h-6 md:w-6" />
            Explorer la boutique
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

function HeroBgParallax() {
  const [scale, setScale] = React.useState(1);
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleScroll = () => {
      if (!isMobile) {
        const y = window.scrollY;
        setScale(1 + Math.min(y / 1200, 0.18)); // Zoom max 1.18
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  return (
    <div className="absolute inset-0 w-full h-full z-0">
      {/* Fallback de couleur de fond */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-red-900/20 to-black" />
      
      {/* Image principale */}
      <img
        src="/images/AssassinCreed.gif"
        alt="Fond Hero"
        className="w-full h-full object-cover"
        style={{
          transform: isMobile ? 'scale(1)' : `scale(${scale})`,
          transition: 'transform 0.2s cubic-bezier(.4,1,.7,1)',
          opacity: imageLoaded && !imageError ? 1 : 0,
        }}
        onLoad={() => setImageLoaded(true)}
        onError={() => {
          console.log('Image de fond non chargée, utilisation du fallback');
          setImageError(true);
          setImageLoaded(true);
        }}
        draggable={false}
      />

      {/* Image de fallback si l'image principale échoue */}
      {imageError && (
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-gray-900 to-black animate-pulse" />
      )}
      
      {/* Overlay assombrissant */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
    </div>
  );
}

export default Hero;