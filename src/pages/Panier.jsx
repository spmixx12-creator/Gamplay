import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/CartContext';
import { useNavigate } from 'react-router-dom';
import "../components/sections/HeroGlitch.css";

export default function Panier() {
  const { cart, updateQty, removeFromCart, resetCart } = useCart();
  const pageRef = useRef(null);
  const [parallax, setParallax] = React.useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const handleParallax = (e) => {
    const rect = pageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  };

  // Extraction du nombre depuis item.price (ex: '1000 FCFA' -> 1000)
  const total = cart.reduce((sum, item) => {
    const priceNum = typeof item.price === 'string' ? parseInt(item.price.replace(/[^\d]/g, '')) : item.price;
    return sum + priceNum * item.qty;
  }, 0);

  return (
    <section
      ref={pageRef}
      onMouseMove={handleParallax}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden px-2 sm:px-4 py-8 sm:py-12"
      style={{ 
        perspective: 1200,
        background: `url('/images/about the shit or myself.gif') center/cover no-repeat`,
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />
      {/* Lueurs rouges en fond */}
      <motion.div
        className="pointer-events-none absolute left-0 bottom-0 w-1/2 h-1/3 z-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 80%, rgba(215,0,0,0.22) 0%, transparent 80%)',
          filter: 'blur(40px)',
        }}
        animate={{ opacity: [0.7, 0.4, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-0 bottom-0 w-1/2 h-1/3 z-0"
        style={{
          background: 'radial-gradient(ellipse at 70% 90%, rgba(215,0,0,0.15) 0%, transparent 80%)',
          filter: 'blur(60px)',
        }}
        animate={{ opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Titre animé */}
      <motion.h1
        className="font-orbitron text-3xl sm:text-4xl md:text-6xl font-black uppercase text-brand-light text-shadow mb-6 sm:mb-8 mt-4 sm:mt-8 relative z-10 px-2 text-center"
        style={{
          x: parallax.x * 10,
          y: parallax.y * 10,
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="glitch" data-text="Panier">Panier</span>
      </motion.h1>

      <div className="relative z-20 w-full max-w-3xl bg-brand-dark/80 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 border border-brand-gray/40 backdrop-blur-md mx-2">
        {cart.length === 0 ? (
          <div className="text-brand-light text-center py-8 sm:py-12">
            <div className="text-3xl sm:text-4xl mb-4">🎮</div>
            <div className="text-xl sm:text-2xl font-orbitron font-bold mb-2 text-white">Prêt à <span className="text-brand-accent">DOMINER</span> ?</div>
            <div className="text-base sm:text-lg text-gray-300 mb-6">Votre arsenal gaming vous attend !</div>
            <button
              onClick={() => { navigate('/'); setTimeout(() => { const el = document.getElementById('products'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 300); }}
              className="bg-brand-accent text-white font-bold py-3 px-4 sm:px-6 rounded-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
            >
              🚀 Découvrir nos produits
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:gap-6">
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.div
                    key={item.name + (item.type || '') + (item.pack || '') + idx}
                    className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 md:gap-6 bg-black/60 rounded-xl p-3 sm:p-4 shadow border border-brand-accent/20"
                    style={{
                      x: parallax.x * 4,
                      y: parallax.y * 4,
                      willChange: 'transform',
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                  >
                    {/* Image et infos principales */}
                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                      <img src={item.img} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border-2 border-brand-accent/40 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-orbitron text-lg sm:text-xl text-brand-light font-bold truncate">
                          {item.name}
                          {item.slug === 'cod-point-cp' && item.cpOption ? ` - ${item.cpOption}` : ''}
                        </div>
                        {item.name === 'Autocollants Gaming' && (
                          <div className="text-xs text-gray-400 mt-1 flex flex-wrap gap-1 sm:gap-2">
                            <span className="px-2 py-1 rounded-full bg-brand-accent/20 text-brand-accent border border-brand-accent/30 text-xs">Type : {item.type}</span>
                            <span className="px-2 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20 text-xs">Pack : {item.pack}</span>
                          </div>
                        )}
                        <div className="text-brand-accent font-bold mt-1 text-sm sm:text-base">{item.price} FCFA</div>
                      </div>
                    </div>
                    
                    {/* Contrôles quantité et suppression */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                      <div className="flex items-center gap-2">
                        <label className="text-brand-light text-sm font-semibold sm:hidden">Qté:</label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={item.qty}
                          onChange={e => updateQty(item.name, Number(e.target.value), item.type, item.pack)}
                          className="w-14 sm:w-16 rounded bg-black/60 border border-brand-accent/40 text-brand-light px-2 py-1 text-center text-sm sm:text-base"
                        />
                      </div>
                      <button
                        onClick={() => removeFromCart(item.name, item.type, item.pack)}
                        className="text-red-500 hover:text-red-700 font-bold text-lg sm:text-xl p-1"
                      >
                        ×
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Section total et boutons */}
            <div className="flex flex-col gap-4 mt-6 sm:mt-8">
              <div className="text-brand-light text-xl sm:text-2xl font-bold text-center sm:text-left">Total : <span className="text-brand-accent">{total} FCFA</span></div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <motion.button
                  className="magnetic-button bg-brand-accent text-white font-bold py-3 px-6 sm:px-8 rounded-lg text-lg sm:text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 animate-glow order-1 sm:order-1"
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/checkout')}
                >
                  Finaliser la commande
                </motion.button>
                <button
                  className="bg-black/40 text-brand-accent font-bold py-2 px-4 sm:px-6 rounded-lg text-sm sm:text-base hover:bg-brand-accent hover:text-white transition-all duration-300 border border-brand-accent/40 order-2 sm:order-2"
                  onClick={() => { navigate('/'); setTimeout(() => { const el = document.getElementById('products'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 300); }}
                >
                  Ajouter un autre produit
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
} 