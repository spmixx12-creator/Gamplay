import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Menu, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '@/lib/CartContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartAnim, cart } = useCart();
  // Calcul de la quantité totale d'articles
  const totalQuantity = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const handleNavClick = (href) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };
  const navItems = [
    { name: 'Boutique', href: '#products' },
    { name: 'Avantages', href: '#benefits' },
    { name: 'Avis', href: '#testimonials' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center glassmorphism mt-4 rounded-xl relative">
        <button
          type="button"
          className="flex items-center space-x-2 bg-transparent border-none outline-none cursor-pointer"
          style={{ background: 'none' }}
          onClick={() => {
            if (location.pathname !== '/') {
              navigate('/');
              setTimeout(() => {
                const el = document.getElementById('hero');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 350);
            } else {
              const el = document.getElementById('hero');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
            setMobileMenuOpen(false);
          }}
        >
          <Gamepad2 className="h-8 w-8 text-brand-accent" />
          <span className="font-orbitron text-2xl font-bold text-brand-light">GAMPLAY</span>
        </button>
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.href)}
              className="text-brand-light hover:text-brand-accent transition-colors duration-300 font-semibold bg-transparent border-none outline-none cursor-pointer"
              style={{ background: 'none' }}
            >
              {item.name}
            </button>
          ))}
          {/* Bouton de retour vers Accessoires Phares si on est sur une page produit */}
          {location.pathname.startsWith('/produit/') && (
            <button
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  const productsSection = document.getElementById('products');
                  if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 350);
                setMobileMenuOpen(false);
              }}
              className="text-brand-accent hover:text-red-400 transition-colors duration-300 font-semibold bg-transparent border-none outline-none cursor-pointer flex items-center gap-2"
              style={{ background: 'none' }}
            >
              🎯 Accessoires Phares
            </button>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => {
              if (location.pathname !== '/panier') {
                navigate('/panier');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 350);
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              setMobileMenuOpen(false);
            }}
            className={`inline-block md:bg-brand-accent bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold py-2 px-5 md:px-6 rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 text-base md:text-lg relative ${cartAnim ? 'cart-bounce' : ''}`}
          > 
            <span className="md:hidden relative">
              🛒
              {totalQuantity > 0 && (
                <span className={`cart-badge cart-badge-transparent ${cartAnim ? 'cart-badge-anim' : ''}`}>{totalQuantity}</span>
              )}
            </span>
            <span className="hidden md:inline relative">
              🛒 Mon panier
              {totalQuantity > 0 && (
                <span className={`cart-badge cart-badge-desktop cart-badge-transparent ${cartAnim ? 'cart-badge-anim' : ''}`}>{totalQuantity}</span>
              )}
            </span>
          </button>
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-lg bg-brand-accent text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/60"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-16 left-0 right-0 mx-4 bg-brand-dark/95 rounded-2xl shadow-lg flex flex-col items-center py-8 gap-6 z-50 border border-brand-accent"
          >
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="text-brand-light text-base font-bold hover:text-brand-accent transition-colors duration-300 bg-transparent border-none outline-none cursor-pointer"
                style={{ background: 'none' }}
              >
                {item.name}
              </button>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;