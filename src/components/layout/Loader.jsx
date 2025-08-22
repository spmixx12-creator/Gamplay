import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';

const Typewriter = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i > text.length) {
        clearInterval(intervalId);
        if (onComplete) onComplete();
      }
    }, 100);
    return () => clearInterval(intervalId);
  }, [text, onComplete]);

  return <span>{displayedText}</span>;
};

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-dark"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <Gamepad2 className="h-20 w-20 text-brand-accent animate-pulse-red" />
        <span className="font-orbitron text-5xl font-bold text-brand-light mt-4">GAMPLAY</span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="text-brand-light text-xl mt-8 font-sans"
      >
        <Typewriter text="Prépare-toi à jouer différemment…" />
      </motion.p>
    </motion.div>
  );
};

export default Loader;