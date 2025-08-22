import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const ScrollProgressBar = () => {
  const [width, setWidth] = useState(0);
  const springWidth = useSpring(width, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollY / scrollHeight) * 100;
      setWidth(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-brand-accent z-[100]"
      style={{ width: `${springWidth.get()}%` }}
    />
  );
};

export default ScrollProgressBar;