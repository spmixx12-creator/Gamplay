import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Manifesto = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', staggerChildren: 0.3 } },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section id="manifesto" ref={ref} className="py-24 md:py-40 bg-brand-gray relative overflow-hidden">
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(215,0,0,0.1),_transparent_40%)] opacity-50"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.h2
          variants={variants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-3xl md:text-5xl font-bold text-brand-light max-w-4xl mx-auto leading-tight"
        >
          <motion.span variants={lineVariants} className="block"><span className="text-brand-accent">Chaque détail</span> compte.</motion.span>
          <motion.span variants={lineVariants} className="block mt-2">Chaque accessoire est un <span className="text-brand-accent">pouvoir</span>.</motion.span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto font-sans"
        >
          Chaque accessoire compte pour ta performance. Vise l'excellence, choisis
          <span className="relative inline-block align-middle ml-2">
            <span className="relative z-10">GamPlay</span>
            <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" width="120" height="44" viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'120%',height:'1.7em'}}>
              <ellipse
                cx="60" cy="22" rx="54" ry="18"
                stroke="#d70000"
                strokeWidth="3.2"
                fill="none"
                strokeDasharray="220"
                strokeDashoffset="0"
                style={{
                  animation: 'oval-draw-loop 2.8s cubic-bezier(.7,0,.3,1) infinite'
                }}
              />
            </svg>
          </span>.
        </motion.p>
      </div>
    </section>
  );
};

export default Manifesto;