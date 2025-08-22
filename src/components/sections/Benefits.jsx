import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Truck, Headphones, Gamepad2, Star } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: "Performance Maximale",
    description: "Améliorez votre réactivité et votre précision avec nos accessoires optimisés pour le gaming mobile.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Shield,
    title: "Qualité Premium",
    description: "Produits testés et approuvés par des gamers professionnels. Durabilité garantie.",
    color: "from-blue-500 to-purple-500"
  },
  {
    icon: Truck,
    title: "Livraison Rapide",
    description: "Expédition gratuite en 24h. Recevez vos accessoires rapidement pour ne pas rater vos sessions.",
    color: "from-green-500 to-teal-500"
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Notre équipe d'experts gaming est disponible pour vous accompagner à tout moment.",
    color: "from-pink-500 to-red-500"
  },
  {
    icon: Gamepad2,
    title: "Compatible Universel",
    description: "Fonctionne avec tous les smartphones et tablettes. Installation simple et rapide.",
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: Star,
    title: "Satisfaction Garantie",
    description: "30 jours d'essai sans risque pour tester nos produits et améliorer votre gaming.",
    color: "from-purple-500 to-pink-500"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-gradient-to-b from-red-900 via-red-800 to-red-900 relative overflow-hidden">
      {/* Image de fond */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/images/Cozy Friends Coloring Pages (1).jpg"
          alt="Fond Benefits"
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Overlay pour assurer la lisibilité */}
        <div className="absolute inset-0 bg-black/70 pointer-events-none" />
      </div>
      
      {/* Effet de particules en arrière-plan */}
      <div className="absolute inset-0 opacity-20 z-10">
        <div className="absolute top-20 left-10 w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-brand-accent rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse delay-2000" />
        <div className="absolute bottom-40 right-1/3 w-1 h-1 bg-brand-accent rounded-full animate-pulse delay-3000" />
      </div>

      {/* Éléments flottants rouges */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Formes géométriques flottantes */}
        <motion.div
          className="absolute top-1/4 left-1/6 w-4 h-4 bg-brand-accent/30 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-1/3 right-1/5 w-6 h-6 bg-red-600/40 rounded-lg rotate-45"
          animate={{
            y: [0, 15, 0],
            rotate: [45, 90, 45],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-brand-accent/50 rounded-full"
          animate={{
            x: [0, 10, 0],
            y: [0, -10, 0],
            opacity: [0.5, 0.9, 0.5]
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-2/3 right-1/4 w-5 h-5 bg-red-700/35 rounded-lg"
          animate={{
            y: [0, -15, 0],
            x: [0, 5, 0],
            rotate: [0, 180, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-1/3 left-1/5 w-4 h-4 bg-brand-accent/40 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
            y: [0, 10, 0]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-1/2 right-1/6 w-3 h-3 bg-red-600/45 rounded-lg rotate-12"
          animate={{
            x: [0, -8, 0],
            y: [0, 8, 0],
            rotate: [12, 45, 12]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Lignes flottantes */}
        <motion.div
          className="absolute top-1/4 right-1/3 w-8 h-0.5 bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent"
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scaleX: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-6 h-0.5 bg-gradient-to-r from-transparent via-red-600/50 to-transparent"
          animate={{
            opacity: [0.3, 0.9, 0.3],
            x: [0, 5, 0]
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        {/* Titre de section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 mt-12"
        >
                     <h2 className="text-4xl md:text-5xl font-bold mb-4 font-orbitron">
             <span className="text-white drop-shadow-lg">POURQUOI CHOISIR</span> <span className="text-brand-accent relative">
               <motion.span 
                 className="absolute inset-0 border-2 border-brand-accent rounded-lg transform rotate-1 scale-105 opacity-60"
                 animate={{
                   scale: [1.05, 1.15, 1.05],
                   rotate: [1, -1, 1],
                   opacity: [0.6, 0.8, 0.6]
                 }}
                 transition={{
                   duration: 3,
                   repeat: Infinity,
                   ease: "easeInOut"
                 }}
               ></motion.span>
               <span className="relative z-10">GAMPLAY</span>
             </span> <span className="text-white drop-shadow-lg">?</span>
           </h2>
                     <p className="text-xl text-white drop-shadow-lg max-w-3xl mx-auto font-medium">
             Découvrez les avantages qui font de GAMPLAY votre partenaire gaming de confiance
           </p>
        </motion.div>

                 {/* Grille des avantages */}
         <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-20"
         >
           {benefits.map((benefit, index) => (
             <motion.div
               key={index}
               variants={itemVariants}
               whileHover={{ 
                 scale: 1.05,
                 y: -10,
                 transition: { duration: 0.3, ease: "easeOut" }
               }}
               className="group relative"
             >
               <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md border border-gray-700/50 rounded-2xl p-8 h-full transition-all duration-300 hover:border-brand-accent/70 hover:shadow-2xl hover:shadow-brand-accent/30 relative z-20">
                 {/* Icône avec gradient animé */}
                 <div className="relative mb-6">
                   <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${benefit.color} p-0.5 group-hover:scale-110 transition-transform duration-300`}>
                     <div className="w-full h-full bg-gray-900 rounded-xl flex items-center justify-center">
                       <benefit.icon className="w-8 h-8 text-white" />
                     </div>
                   </div>
                   {/* Effet de lueur */}
                   <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${benefit.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`} />
                 </div>

                 {/* Contenu */}
                 <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-accent transition-colors duration-300 relative z-10">
                   {benefit.title}
                 </h3>
                 <p className="text-white leading-relaxed relative z-10 font-medium">
                   {benefit.description}
                 </p>

                 {/* Effet de bordure animée */}
                 <div className="absolute inset-0 rounded-2xl border border-transparent bg-gradient-to-r from-brand-accent/0 via-brand-accent/0 to-brand-accent/0 group-hover:from-brand-accent/30 group-hover:via-brand-accent/20 group-hover:to-brand-accent/30 transition-all duration-500 opacity-0 group-hover:opacity-100" />
               </div>
             </motion.div>
           ))}
         </motion.div>

                 {/* Call-to-action */}
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.5 }}
           viewport={{ once: true }}
           className="text-center mt-16 relative z-20"
         >
           <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-8 shadow-2xl shadow-white/10 relative z-20">
             <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
               Prêt à Dominer ?
             </h3>
             <p className="text-white mb-6 max-w-2xl mx-auto font-medium relative z-10">
               Rejoignez des milliers de gamers qui ont déjà amélioré leurs performances avec nos accessoires premium.
             </p>
             <button 
               onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
               className="bg-gradient-to-r from-brand-accent to-red-600 text-white font-bold py-4 px-8 rounded-xl hover:from-red-600 hover:to-brand-accent transition-all duration-300 transform hover:scale-105 shadow-lg shadow-brand-accent/30 relative z-10"
             >
               Découvrir nos Produits
             </button>
           </div>
         </motion.div>
      </div>
    </section>
  );
}