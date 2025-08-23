import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Products.css';

  const products = [
  {
    name: 'Gants Anti-Transpiration',
    price: '1000 FCFA',
    description: "Gants conçus pour éviter la transpiration et améliorer la prise en main lors de vos sessions de jeu.",
    img: '/images/IMG-20250720-WA0001.jpg',
    alt: 'Gantelets de jeu anti-transpiration',
    slug: 'gants-anti-transpiration'
  },
  {
    name: 'Gâchettes FPS Pro',
    price: '3500 FCFA',
    description: "Déclenchez vos tirs plus rapidement avec ces gâchettes professionnelles pour mobile.",
    img: '/images/IMG-20250720-WA0002.jpg',
    alt: 'Gâchettes de jeu pour mobile',
    slug: 'gachettes-fps-pro'
  },
  {
    name: 'Autocollants Gaming',
    price: 'Pack 20pcs à 1100 FCFA ou 40pcs à 2000 FCFA',
    description: "Personnalisez votre setup avec ces autocollants stylés pour gamers. Choisissez entre pack de 20 ou 40 autocollants.",
    img: '/images/IMG-20250720-WA0004.jpg',
    alt: 'Autocollants de style gaming',
    slug: 'autocollants-gaming'
  },
    {
      name: 'COD Point (CP)',
      price: 'à partir de 1390 FCFA',
    description: 'Achetez vos COD Points (CP) pour Call of Duty Mobile',
    img: '/images/téléchargement (7).jpg',
      alt: 'COD Point (CP)',
      slug: 'cod-point-cp'
    },
  ];

// Composant d'image animée
const AnimatedProductImage = ({ product, idx, isEven, isMobile }) => {
  const imageRef = useRef(null);
  const isInView = useInView(imageRef, { once: true, margin: "-100px" });

  const imageVariants = {
    hidden: { 
      scale: 0.8, 
      opacity: 0,
      x: isEven ? 50 : -50,
      rotateY: isEven ? -15 : 15
    },
    visible: { 
      scale: 1.1, 
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: idx * 0.2
      }
    },
    hover: {
      scale: 1.25,
      rotateY: isEven ? 5 : -5,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 1.2,
        delay: idx * 0.2 + 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="flex-shrink-0 w-1/2 flex items-center justify-center overflow-hidden relative" ref={imageRef}>
      {/* Effet de lueur animée */}
      <motion.div
        className={`absolute inset-0 rounded-full blur-3xl ${
          isEven ? 'bg-red-500/20' : 'bg-red-600/30'
        }`}
        variants={glowVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      />
      
      {/* Gradient overlay avec fondu progressif */}
      <div className={`absolute inset-0 z-10 ${
        isEven 
          ? 'bg-gradient-to-r from-transparent via-transparent via-transparent to-black/80' 
          : 'bg-gradient-to-l from-transparent via-transparent via-transparent to-red-900/80'
      } smooth-gradient`} />
      
      {/* Image principale animée */}
      <motion.img 
        src={product.img} 
        alt={product.alt} 
        className="w-full h-full object-cover object-center relative z-20 product-glow parallax-image" 
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        whileHover="hover"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px'
        }}
      />
      
      {/* Effet de particules flottantes */}
      <motion.div
        className="absolute inset-0 z-30 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: idx * 0.3 + 1 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${
              isEven ? 'bg-red-400' : 'bg-red-300'
            } opacity-60`}
            style={{
              left: `${20 + Math.sin(i) * 60}%`,
              top: `${30 + Math.cos(i) * 40}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default function Products() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-50px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section id="products" className="py-24 md:py-32 relative overflow-hidden bg-gray-100" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          variants={titleVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative overflow-hidden drop-shadow-lg title-glow">
            <span className="shine-random">
              <span style={{ color: '#111' }}>Accessoires</span> <span style={{ color: '#D70000' }}>Phares</span>
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Conçus pour la performance, taillés pour la victoire.</p>
        </motion.div>
        
        {/* Mobile : bandes horizontales avec animations */}
        <motion.div 
          className="flex flex-col gap-0 sm:hidden"
          variants={containerVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
        >
          {products.map((product, idx) => {
            const bg = idx % 2 === 0 ? 'bg-brand-dark' : 'bg-red-900';
            const isEven = idx % 2 === 0;
            
            const productVariants = {
              hidden: { opacity: 0, x: isEven ? -50 : 50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.8,
                  delay: idx * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }
              }
            };

            return (
              <motion.div 
                key={idx} 
                className={`w-full min-h-[340px] flex flex-row items-stretch ${bg} relative overflow-hidden`}
                variants={productVariants}
              >
                {isEven ? (
                  <>
                    <motion.div 
                      className="flex-1 flex flex-col justify-center pl-6 pr-2 py-8 relative z-10 text-zone"
                      initial={{ opacity: 0, x: -30 }}
                      animate={isSectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                      transition={{ delay: idx * 0.2 + 0.3, duration: 0.6 }}
                    >
                      <h3 className="text-3xl font-bold font-orbitron text-white mb-2 leading-tight">{product.name}</h3>
                      <p className="text-brand-accent text-2xl font-semibold mb-2">{product.price}</p>
                      <p className="text-gray-200 text-base mb-6 opacity-90">{product.description}</p>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bounce-in"
                      >
                        <Button className="px-8 py-3 text-base font-bold bg-white/80 text-black rounded-lg shadow-md hover:bg-white w-fit" onClick={() => { navigate(`/produit/${product.slug}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Commander</Button>
                      </motion.div>
                    </motion.div>
                    <AnimatedProductImage product={product} idx={idx} isEven={isEven} isMobile={true} />
                  </>
                ) : (
                  <>
                    <AnimatedProductImage product={product} idx={idx} isEven={isEven} isMobile={true} />
                    <motion.div 
                      className="flex-1 flex flex-col justify-center pr-6 pl-2 py-8 relative z-10 text-zone-red"
                      initial={{ opacity: 0, x: 30 }}
                      animate={isSectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                      transition={{ delay: idx * 0.2 + 0.3, duration: 0.6 }}
                    >
                      <h3 className="text-3xl font-bold font-orbitron text-white mb-2 leading-tight">{product.name}</h3>
                      <p className="text-brand-accent text-2xl font-semibold mb-2">{product.price}</p>
                      <p className="text-gray-200 text-base mb-6 opacity-90">{product.description}</p>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bounce-in"
                      >
                        <Button className="px-8 py-3 text-base font-bold bg-white/80 text-black rounded-lg shadow-md hover:bg-white w-fit" onClick={() => { navigate(`/produit/${product.slug}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Commander</Button>
                      </motion.div>
                    </motion.div>
                  </>
                )}
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* Desktop/tablette : grille avec animations */}
        <motion.div 
          className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
        >
          {products.map((product, idx) => (
            <motion.div 
              key={idx} 
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-between border border-gray-100 relative overflow-hidden group product-card"
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    delay: idx * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }
                }
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              {/* Effet de lueur au survol */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Image avec animation */}
              <motion.div
                className="relative mb-4 product-3d"
                whileHover={{ scale: 1.1, rotateY: 5 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <motion.img 
                  src={product.img} 
                  alt={product.alt} 
                  className="w-32 h-32 object-contain rounded-xl bg-gray-100" 
                  style={{ transformStyle: 'preserve-3d' }}
                />
                {/* Effet de lueur autour de l'image */}
                <div className="absolute inset-0 rounded-xl bg-red-500/20 blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
              
              <h3 className="text-xl font-bold font-orbitron text-gray-900 mb-2 text-center">{product.name}</h3>
              <p className="text-brand-accent text-lg font-semibold mb-2 price-glow">{product.price}</p>
              {product.slug === 'cod-point-cp' ? (
                <p className="text-gray-500 text-center text-base mb-4 opacity-80 hidden sm:block">{product.description}</p>
              ) : (
                <p className="text-gray-500 text-center text-base mb-4 opacity-80">{product.description}</p>
              )}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bounce-in"
              >
                <Button className="w-full mt-auto text-black stylish-cta-btn" onClick={() => { navigate(`/produit/${product.slug}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Commander</Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}