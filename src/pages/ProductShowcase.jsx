import React from 'react';
import { Link } from 'react-router-dom';

const pastelBg = [
  'bg-[#e3eafc]', // bleu pastel
  'bg-[#f7ede2]', // beige pastel
  'bg-[#fce4ec]', // rose pastel
  'bg-[#ffe5e5]'  // rouge pastel doux
];

export default function ProductShowcase() {
  return (
    <div className="min-h-screen w-full">
      {/* Barre de navigation simple */}
      <nav className="w-full flex justify-between items-center px-6 py-4 bg-white/80 shadow-sm fixed top-0 left-0 z-50">
        <span className="font-orbitron text-2xl font-bold text-gray-900">GAMPLAY</span>
        <div className="flex gap-6">
          <Link to="#main" className="text-gray-700 font-semibold hover:text-red-500 transition">Produit</Link>
          <Link to="#promo" className="text-gray-700 font-semibold hover:text-red-500 transition">Promo</Link>
          <Link to="#complementaires" className="text-gray-700 font-semibold hover:text-red-500 transition">Complémentaires</Link>
          <Link to="#suggestions" className="text-gray-700 font-semibold hover:text-red-500 transition">Suggestions</Link>
        </div>
      </nav>
      <div className="pt-24 flex flex-col gap-16">
        {/* 1. Section produit principale */}
        <section id="main" className={`w-full flex justify-center ${pastelBg[0]} py-12 px-4`}>
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-8">
            <img src="/images/IMG-20250720-WA0001.jpg" alt="Gantelets de jeu anti-transpiration" className="w-72 h-72 object-cover rounded-2xl border-2 border-brand-accent shadow-lg" />
            <div className="flex flex-col items-center md:items-start w-full">
              <h1 className="text-3xl md:text-5xl font-bold font-orbitron text-gray-900 mb-4">Gantelet Anti-transpirant</h1>
              <p className="text-lg text-gray-700 mb-6 max-w-md text-center md:text-left">Optimisez vos sessions de jeu mobile avec ce gant anti-transpirant, conçu pour la performance et le confort.</p>
              <Link to="/produit/gants-anti-transpiration" className="px-8 py-3 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 transition text-lg">SHOP NOW</Link>
            </div>
          </div>
        </section>
        {/* 2. Section de promotion */}
        <section id="promo" className={`w-full flex justify-center ${pastelBg[1]} py-10 px-4`}>
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-4xl font-bold font-orbitron text-gray-900 mb-2">Promotion Gâchettes -50%</h2>
              <p className="text-base text-gray-700 mb-4 max-w-md text-center md:text-left">Profitez d'une offre exceptionnelle sur les gâchettes mobiles pour une expérience de tir ultra-réactive !</p>
              <Link to="/produit/gachettes-fps-pro" className="px-8 py-3 bg-red-400 text-white font-bold rounded-lg shadow-md hover:bg-red-500 transition text-lg">SHOP NOW</Link>
            </div>
            <img src="/images/IMG-20250720-WA0002.jpg" alt="Gâchettes mobiles" className="w-56 h-56 object-cover rounded-2xl shadow-lg border-4 border-white" />
          </div>
        </section>
        {/* 3. Section produits complémentaires */}
        <section id="complementaires" className={`w-full flex flex-col gap-8 items-center ${pastelBg[2]} py-10 px-4`}>
          {/* Bloc Autocollants */}
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-3xl font-bold font-orbitron text-gray-900 mb-2">Autocollants personnalisés</h2>
              <p className="text-base text-gray-700 mb-4 max-w-md text-center md:text-left">Personnalisez votre setup avec nos autocollants gaming uniques et stylés.</p>
              <Link to="/produit/autocollants-gaming" className="px-8 py-3 bg-red-300 text-white font-bold rounded-lg shadow-md hover:bg-red-400 transition text-lg">SHOP NOW</Link>
            </div>
            <img src="/images/IMG-20250720-WA0004.jpg" alt="Autocollants gaming" className="w-56 h-56 object-cover rounded-2xl shadow-lg border-4 border-white" />
          </div>
          {/* Bloc CP Call of Duty Mobile */}
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-3xl font-bold font-orbitron text-gray-900 mb-2">CP Call of Duty Mobile</h2>
              {/* Description masquée */}
              <Link to="/produit/cod-point-cp" className="px-8 py-3 bg-red-300 text-white font-bold rounded-lg shadow-md hover:bg-red-400 transition text-lg">SHOP NOW</Link>
            </div>
            <img src="/images/téléchargement (7).jpg" alt="CP Call of Duty Mobile" className="w-56 h-56 object-cover rounded-2xl shadow-lg border-4 border-white" />
          </div>
        </section>
        {/* 4. Section suggestions */}
        <section id="suggestions" className={`w-full flex justify-center ${pastelBg[3]} py-10 px-4`}>
          <div className="w-full max-w-4xl flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 flex flex-col items-center md:items-start">
              <h2 className="text-2xl md:text-3xl font-bold font-orbitron text-gray-900 mb-2">Suggestions Gaming</h2>
              <ul className="text-base text-gray-700 mb-4 max-w-md list-disc list-inside text-left">
                <li>Étuis pour téléphone gaming</li>
                <li>Tapis de souris ergonomique</li>
                <li>Accessoires Call of Duty (porte-clés, coques, etc.)</li>
                <li>Supports de jeu mobile</li>
              </ul>
              <Link to="/categories/accessoires-gaming" className="px-8 py-3 bg-red-200 text-gray-900 font-bold rounded-lg shadow-md hover:bg-red-300 transition text-lg">Voir plus d'idées</Link>
            </div>
            <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80" alt="Accessoires gaming" className="w-56 h-56 object-cover rounded-2xl shadow-lg border-4 border-white" />
          </div>
        </section>
      </div>
    </div>
  );
} 