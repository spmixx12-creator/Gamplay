import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const mouseMove = e => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", mouseMove);
    document.body.classList.add('custom-cursor');

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      document.body.classList.remove('custom-cursor');
    };
  }, []);

  useEffect(() => {
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button')) {
        setCursorVariant("link");
      } else if (e.target.closest('h1, h2, h3, p, span')) {
        setCursorVariant("text");
      } else {
        setCursorVariant("default");
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    return () => document.removeEventListener('mouseover', handleMouseOver);
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "#D70000",
      mixBlendMode: "normal",
    },
    text: {
      height: 64,
      width: 64,
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      backgroundColor: "#f8f8f8",
      mixBlendMode: "difference"
    },
    link: {
      height: 48,
      width: 48,
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      backgroundColor: "#D70000",
      mixBlendMode: "normal",
      border: "2px solid #f8f8f8"
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full z-[999] pointer-events-none"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    />
  );
};

export default CustomCursor;