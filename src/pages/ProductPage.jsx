import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '@/lib/CartContext';

// Exemple de base de données produits (à remplacer par une vraie source de données si besoin)
const products = [
  {
    slug: 'gants-anti-transpiration',
    name: 'Gants Anti-Transpiration',
    price: '1000 FCFA',
    img: '/images/IMG-20250720-WA0001.jpg',
    alt: 'Gantelets de jeu anti-transpiration',
    description: "Gants conçus pour éviter la transpiration et améliorer la prise en main lors de vos sessions de jeu.",
    features: [
      'Matière respirante',
      'Taille universelle',
      'Confort optimal'
    ]
  },
  {
    slug: 'gachettes-fps-pro',
    name: 'Gâchettes FPS Pro',
    price: '3500 FCFA',
    img: '/images/IMG-20250720-WA0002.jpg',
    alt: 'Gâchettes de jeu pour mobile',
    description: "Déclenchez vos tirs plus rapidement avec ces gâchettes professionnelles pour mobile.",
    features: [
      'Réponse ultra-rapide',
      'Compatibles tous smartphones',
      'Installation facile'
    ]
  },
  {
    slug: 'autocollants-gaming',
    name: 'Autocollants Gaming',
    price: '2000 FCFA',
    img: '/images/IMG-20250720-WA0004.jpg',
    alt: 'Autocollants de style gaming',
    description: "Personnalisez votre setup avec ces autocollants stylés pour gamers. Pack de 40 autocollants inclus.",
    features: [
      'Pack de 40 autocollants',
      'Design exclusif',
      "Résistants à l'eau",
      'Faciles à coller'
    ]
  },
  {
    slug: 'cod-point-cp',
    name: 'COD Point (CP)',
    img: '/images/téléchargement (7).jpg',
    alt: 'COD Point (CP)',
    description: "Achetez vos COD Points (CP) pour Call of Duty Mobile. Bonus inclus pour chaque pack !",
    options: [
      { label: '80CP', price: 1390 },
      { label: '420CP', price: 5000 },
      { label: '880CP', price: 10000 },
      { label: '2400CP', price: 25000 },
      { label: '5000CP', price: 50000 },
      { label: '10800CP', price: 100000 },
    ],
    features: [
      'Livraison rapide',
      'Bonus inclus',
      'Paiement sécurisé'
    ]
  },
];

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, cart, triggerCartAnimation } = useCart();
  const [qty, setQty] = useState(1);
  const [pack, setPack] = useState('30');
  const [tab, setTab] = useState('cute');
  const [bgImageIndex, setBgImageIndex] = useState(0);
  const [cpOption, setCpOption] = useState('80CP');
  const [stickerPack, setStickerPack] = useState('40'); // Nouvel état pour le choix du pack
  const product = products.find(p => p.slug === slug);

  // Images de fond alternées
  const backgroundImages = [
    '/images/téléchargement (8).gif',
    '/images/about the shit or myself.gif'
  ];

  // Fonction pour alterner l'image de fond
  const toggleBackground = () => {
    setBgImageIndex((prev) => (prev + 1) % backgroundImages.length);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-brand-light px-4">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center">Produit introuvable</h1>
        <button onClick={() => navigate(-1)} className="bg-brand-accent text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-bold text-sm sm:text-base">Retour</button>
      </div>
    );
  }

  // Prix dynamique pour les autocollants et COD Point
  let dynamicPrice = product.price;
  if (product.slug === 'autocollants-gaming') {
    if (stickerPack === '20') {
      dynamicPrice = '1100 FCFA';
    } else {
      dynamicPrice = '2000 FCFA';
    }
  }
  if (product.slug === 'cod-point-cp') {
    const found = product.options.find(opt => opt.label === cpOption);
    dynamicPrice = found ? found.price : product.options[0].price;
  }

  return (
    <section 
      className="min-h-screen flex items-center justify-center bg-brand-dark px-2 sm:px-4 py-8 md:py-16 pt-24 md:pt-32 lg:pt-36 relative overflow-hidden"
      style={{
        background: `url('${backgroundImages[bgImageIndex]}') center/cover no-repeat`,
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

      <motion.div
        className="w-full max-w-4xl mx-2 md:mx-4 bg-brand-dark/90 rounded-2xl md:rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border-2 border-brand-accent/60 glassmorphism relative z-10"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        {/* Image */}
        <div className="md:w-1/2 flex items-center justify-center bg-black/40 p-4 md:p-8 lg:p-12">
          <img src={product.img} alt={product.alt} className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 object-cover rounded-xl md:rounded-2xl border-2 border-brand-accent shadow-lg" />
        </div>
        {/* Infos */}
        <div className="flex-1 flex flex-col justify-center p-4 md:p-8 lg:p-12">
          <h1 className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-brand-light font-bold mb-2">{product.name}</h1>
          
          <div className="text-brand-accent text-xl sm:text-2xl font-bold mb-3">{dynamicPrice} FCFA</div>
          <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed max-w-xl">{product.description}</p>
          <ul className="text-gray-400 text-xs sm:text-sm mb-4 md:mb-6 w-full max-w-lg list-disc list-inside">
            {product.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          {/* Options spécifiques pour les autocollants */}
          {product.slug === 'autocollants-gaming' && (
            <div className="mb-8 p-4 md:p-6 bg-gradient-to-r from-brand-accent/20 to-red-500/20 border border-brand-accent/30 rounded-2xl backdrop-blur-sm">
              <h3 className="text-lg md:text-xl font-bold text-white mb-3 flex items-center gap-2">
                🎯 Pack d'autocollants Gaming
              </h3>
              <p className="text-gray-300 mb-4 text-sm md:text-base">
                Choisissez votre pack d'autocollants de haute qualité avec des designs exclusifs pour gamers.
              </p>
              
              {/* Sélection du pack */}
              <div className="mb-6">
                <label className="text-brand-light font-semibold block mb-3 text-sm md:text-base">Choisissez votre pack :</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setStickerPack('20')}
                    className={`flex-1 px-3 md:px-4 py-2 md:py-3 rounded-lg border-2 text-center font-bold transition-all duration-200 ${
                      stickerPack === '20' 
                        ? 'bg-brand-accent text-white border-brand-accent shadow-lg shadow-red-500/30' 
                        : 'bg-black/40 text-brand-accent border-brand-accent/40 hover:bg-brand-accent/20'
                    }`}
                  >
                    <div className="text-base md:text-lg font-bold">20 Autocollants</div>
                    <div className="text-xs md:text-sm opacity-90">1100 FCFA</div>
                  </button>
                  <button
                    onClick={() => setStickerPack('40')}
                    className={`flex-1 px-3 md:px-4 py-2 md:py-3 rounded-lg border-2 text-center font-bold transition-all duration-200 ${
                      stickerPack === '40' 
                        ? 'bg-brand-accent text-white border-brand-accent shadow-lg shadow-red-500/30' 
                        : 'bg-black/40 text-brand-accent border-brand-accent/40 hover:bg-brand-accent/20'
                    }`}
                  >
                    <div className="text-base md:text-lg font-bold">40 Autocollants</div>
                    <div className="text-xs md:text-sm opacity-90">2000 FCFA</div>
                  </button>
                </div>
              </div>
              
              {/* Affichage du pack sélectionné */}
              <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4">
                <div className="text-center p-2 md:p-3 bg-black/40 rounded-lg">
                  <div className="text-xl md:text-2xl font-bold text-brand-accent">{stickerPack}</div>
                  <div className="text-xs md:text-sm text-gray-400">Autocollants</div>
                </div>
                <div className="text-center p-2 md:p-3 bg-black/40 rounded-lg">
                  <div className="text-base md:text-lg font-bold text-white">
                    {stickerPack === '20' ? '1100' : '2000'}
                  </div>
                  <div className="text-xs md:text-sm text-gray-400">FCFA</div>
                </div>
              </div>
              
              <div className="text-center">
                <span className="inline-block bg-gradient-to-r from-green-500 to-green-600 text-white px-3 md:px-4 py-1 md:py-2 rounded-full font-bold text-xs md:text-sm uppercase tracking-wider border border-white/20 shadow-lg shadow-green-500/30">
                  ✅ Disponible
                </span>
              </div>
            </div>
          )}
          {/* Options spécifiques pour COD Point (CP) */}
          {product.slug === 'cod-point-cp' && (
            <div className="mb-6 md:mb-8">
              <label className="text-brand-light font-semibold block mb-2 text-sm md:text-base">Choisissez votre pack :</label>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {product.options.map(opt => (
                  <button
                    key={opt.label}
                    className={`px-2 sm:px-4 py-2 rounded-lg border text-xs sm:text-base font-bold transition-all duration-200 ${
                      cpOption === opt.label ? 'bg-brand-accent text-white border-brand-accent' : 'bg-black/40 text-brand-accent border-brand-accent/40'
                    }`}
                    onClick={() => setCpOption(opt.label)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              
              {/* Information sur le taux de change */}
              <div className="mt-4 md:mt-6 p-3 md:p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-400 text-base md:text-lg">⚠️</span>
                  <h3 className="text-yellow-400 font-bold text-base md:text-lg">Information Importante</h3>
                </div>
                <p className="text-white font-medium text-sm md:text-base">
                  <span className="text-yellow-400 font-bold">La boutique fait 1 dollar à 3500 FCFA</span> à cause des taxes et des frais de transfert.
                </p>
              </div>
            </div>
          )}
          {/* Bloc quantité : affiché sauf pour COD Point (CP) */}
          {product.slug !== 'cod-point-cp' && (
            <div className="flex flex-col gap-3 mb-6 md:mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <label htmlFor="qty" className="text-brand-light font-semibold text-sm md:text-base">Quantité :</label>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  max={10}
                  value={qty}
                  onChange={e => setQty(Number(e.target.value))}
                  className="w-20 rounded bg-black/60 border border-brand-accent/40 text-brand-light px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-brand-accent text-base md:text-lg"
                />
              </div>
              {product.slug === 'autocollants-gaming' && (
                <p className="text-xs sm:text-sm text-gray-400">
                  💡 Chaque unité = 1 pack de {stickerPack} autocollants
                </p>
              )}
            </div>
          )}
          <button
            className="w-full bg-brand-accent text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl text-lg md:text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 mb-2"
            onClick={() => {
              addToCart({ 
                ...product, 
                price: dynamicPrice, 
                pack, 
                type: tab, 
                cpOption,
                stickerPack: product.slug === 'autocollants-gaming' ? stickerPack : undefined
              }, qty);
              if (cart.length === 0) {
                navigate('/panier');
              } else {
                triggerCartAnimation();
              }
            }}
          >
            Ajouter au panier
          </button>
          <button
            className="w-full mt-2 bg-black/40 text-brand-accent font-bold py-2 md:py-3 px-6 md:px-8 rounded-xl text-sm md:text-base hover:bg-brand-accent hover:text-white transition-all duration-300"
            onClick={() => {
              if (location.pathname !== '/') {
                navigate('/');
                // Attendre que la page se charge puis scroll vers la section produits
                setTimeout(() => {
                  const productsSection = document.getElementById('products');
                  if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 500);
              } else {
                // Si déjà sur la page d'accueil, scroll vers la section produits
                const productsSection = document.getElementById('products');
                if (productsSection) {
                  productsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
          >
            Retour
          </button>

          {/* Bloc Avis Clients supprimé */}
        </div>
      </motion.div>
    </section>
  );
} 