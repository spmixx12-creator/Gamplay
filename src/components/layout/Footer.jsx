import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Instagram, MessageCircle, Twitter, ArrowUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const socialLinks = [
    { icon: <Instagram size={24} />, href: '#', name: 'Instagram' },
    { icon: <Twitter size={24} />, href: '#', name: 'Twitter' },
    { icon: <MessageCircle size={24} />, href: '#', name: 'WhatsApp' },
  ];

  const footerNav = [
    { name: 'Boutique', href: '#products' },
    { name: 'À propos', href: '#manifesto' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <>
      <footer className="bg-brand-gray py-7 md:py-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(215,0,0,0.1),_transparent_40%)] opacity-70"></div>
        <div className="container mx-auto px-6 text-center text-gray-400 relative z-10">
          <div className="flex flex-col items-center space-y-4">
            <motion.a 
              href="#hero" 
              className="flex flex-col items-center space-y-2 group"
              whileHover={{ scale: 1.05 }}
            >
              <Gamepad2 className="h-12 w-12 text-brand-light group-hover:text-brand-accent transition-colors duration-300" />
              <span className="font-orbitron text-4xl font-bold text-brand-light group-hover:text-brand-accent transition-colors duration-300">GAMPLAY</span>
            </motion.a>
            
            <p className="text-base text-gray-300 italic">"Bien équipé, mieux classé."</p>

            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {footerNav.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    if (item.name === 'Contact') {
                      navigate('/contact');
                    } else {
                      const element = document.querySelector(item.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                  }}
                  className="hover:text-brand-accent transition-colors text-lg bg-transparent border-none cursor-pointer"
                >
                  {item.name}
                </button>
              ))}
            </nav>
            <div className="flex justify-center space-x-4">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} aria-label={link.name} className="hover:text-brand-accent transition-colors transform hover:scale-110">
                  {link.icon}
                </a>
              ))}
            </div>
            <div className="text-xs text-gray-500 pt-4 border-t border-gray-800 w-full max-w-lg mx-auto">
              <p>&copy; {new Date().getFullYear()} GAMPLAY. Tous droits réservés.</p>
            </div>
          </div>
        </div>
      </footer>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          className="scroll-to-top magnetic-button bg-brand-accent text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1, rotate: -15 }}
          aria-label="Retour en haut"
        >
          <ArrowUp size={28} />
        </motion.button>
      )}
    </>
  );
};

export default Footer;