import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonials = [
  {
    quote: "Je suis passé de Bronze à Légende grâce à leurs gâchettes.",
    name: "Kevin, Bénin",
    avatar: "Man with glasses smiling, close up shot",
  },
  {
    quote: "Le style, la précision... tout y est. Je recommande à 100%.",
    name: "Yao, Togo",
    avatar: "Young african man with a confident look, gaming setup in background",
  },
  {
    quote: "Enfin des accessoires qui ont du style sans faire 'sapin de Noël'. J'adore.",
    name: "Aïcha, Côte d'Ivoire",
    avatar: "Woman with curly hair smiling, wearing headphones",
  },
  {
    quote: "Les CP arrivent en 5 minutes ! Service ultra rapide et fiable.",
    name: "Moussa, Mali",
    avatar: "Young man with gaming headset, focused expression",
  },
  {
    quote: "Mes gants anti-transpiration ont changé ma vie de gamer mobile.",
    name: "Fatou, Sénégal",
    avatar: "Woman with natural hair, confident gaming pose",
  },
  {
    quote: "Prix compétitifs et qualité premium. Je ne vais plus ailleurs !",
    name: "Kofi, Ghana",
    avatar: "Man with beard, serious gaming expression",
  },
  {
    quote: "Support client exceptionnel. Ils m'ont aidé à choisir le bon pack CP.",
    name: "Zara, Nigeria",
    avatar: "Woman with braids, smiling with phone",
  },
  {
    quote: "Mes autocollants gaming sont uniques ! Tout le monde me les demande.",
    name: "Amadou, Burkina Faso",
    avatar: "Young man with stylish haircut, gaming setup",
  },
  {
    quote: "Livraison express et produits de qualité. GAMPLAY est mon go-to !",
    name: "Aissatou, Guinée",
    avatar: "Woman with headscarf, gaming on mobile",
  },
  {
    quote: "Enfin une boutique qui comprend les besoins des gamers africains.",
    name: "Boubacar, Niger",
    avatar: "Man with traditional cap, modern gaming setup",
  },
  {
    quote: "Mes performances ont explosé depuis que j'utilise leurs accessoires.",
    name: "Mariama, Sierra Leone",
    avatar: "Woman with natural curls, competitive gaming pose",
  },
  {
    quote: "Service client 24/7, ils répondent même à 3h du mat !",
    name: "Ibrahim, Tchad",
    avatar: "Young man with gaming glasses, night gaming session",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [inView]);

  const variants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section id="testimonials" ref={ref} className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,_rgba(215,0,0,0.15),_transparent_50%)]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-light">L'avis de la communauté</h2>
        </motion.div>
        <div className="relative h-56 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl mx-auto text-center"
            >
              <p className="text-2xl md:text-4xl font-bold text-brand-light">"{testimonials[index].quote}"</p>
              <div className="flex items-center justify-center mt-8">
                <img 
                  className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-brand-accent"
                  alt={`Avatar de ${testimonials[index].name}`}
                 src="https://images.unsplash.com/photo-1649399045831-40bfde3ef21d" />
                <span className="font-semibold text-lg text-gray-300">– {testimonials[index].name}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;