import React, { useState, useEffect, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Products from '@/components/sections/Products';
import Benefits from '@/components/sections/Benefits';
import Testimonials from '@/components/sections/Testimonials';
import Promo from '@/components/sections/Promo';
import Loader from '@/components/layout/Loader';
// import CustomCursor from '@/components/ui/CustomCursor'; // Désactivé
import Scene3D from '@/components/layout/Scene3D';
import ScrollProgressBar from '@/components/ui/ScrollProgressBar';
import { Routes, Route } from 'react-router-dom';
import Panier from '@/pages/Panier';
import ProductPage from '@/pages/ProductPage';
import ProductShowcase from '@/pages/ProductShowcase';
import Checkout from '@/pages/Checkout';
import Contact from '@/pages/Contact';

function App() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    
    // Détecter si c'est mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Effet pour rediriger en haut de la page lors des changements de route
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>GAMPLAY | Équipe-toi. Joue. Domine.</title>
        <meta name="description" content="Le site e-commerce one-page pour les accessoires gaming mobile. Gantelets, gâchettes, et plus pour améliorer votre skill." />
      </Helmet>
      {/* Curseur personnalisé désactivé */}
      <ScrollProgressBar />
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>
      <AnimatePresence>
      {!loading && (
        <>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative bg-transparent overflow-x-hidden z-10"
          >
            <Header />
            <Routes>
              <Route path="/" element={
                <main>
                  <Hero />
                  <Manifesto />
                  <Products />
                  <Benefits />
                  <Testimonials />
                  <Promo />
                </main>
              } />
              <Route path="/panier" element={<Panier />} />
              <Route path="/produit/:slug" element={<ProductPage />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
            <Footer />
          </motion.div>
        </>
      )}
      </AnimatePresence>
    </>
  );
}

export default App;