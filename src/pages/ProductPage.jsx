import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
    price: '1500 FCFA',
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
    price: '500 FCFA',
    img: '/images/IMG-20250720-WA0004.jpg',
    alt: 'Autocollants de style gaming',
    description: "Personnalisez votre setup avec ces autocollants stylés pour gamers.",
    features: [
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
      { label: '80CP', price: 1400 },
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
  const { addToCart, cart, triggerCartAnimation } = useCart();
  const [qty, setQty] = useState(1);
  const [pack, setPack] = useState('30');
  const [tab, setTab] = useState('cute');
  const [bgImageIndex, setBgImageIndex] = useState(0);
  const [cpOption, setCpOption] = useState('80CP');
  const [hasVoted, setHasVoted] = useState(false);
  const [voteCount, setVoteCount] = useState(0);
  // SUPPRESSION des états liés aux avis
  // const [reviews, setReviews] = useState([]);
  // const [reviewForm, setReviewForm] = useState({ name: '', comment: '', rating: 5 });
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

  // Fonction pour voter
  const handleVote = () => {
    if (!hasVoted) {
      setVoteCount(prev => prev + 1);
      setHasVoted(true);
      // Sauvegarder le vote dans localStorage
      localStorage.setItem('autocollants-vote', 'true');
      localStorage.setItem('autocollants-voteCount', (voteCount + 1).toString());
    }
  };

  // Charger les données de vote au montage
  React.useEffect(() => {
    const savedVote = localStorage.getItem('autocollants-vote');
    const savedCount = localStorage.getItem('autocollants-voteCount');
    if (savedVote === 'true') {
      setHasVoted(true);
    }
    if (savedCount) {
      setVoteCount(parseInt(savedCount));
    }
  }, []);

  // SUPPRESSION du useEffect de chargement des avis
  // React.useEffect(() => {
  //   if (slug) {
  //     const saved = localStorage.getItem(`product-reviews-${slug}`);
  //     if (saved) setReviews(JSON.parse(saved));
  //   }
  // }, [slug]);

  // SUPPRESSION des handlers d'avis
  // const handleReviewChange = e => {
  //   const { name, value } = e.target;
  //   setReviewForm(f => ({ ...f, [name]: value }));
  // };

  // Soumettre un avis
  // const handleReviewSubmit = e => {
  //   e.preventDefault();
  //   if (!reviewForm.name.trim() || !reviewForm.comment.trim()) return;
  //   const newReview = {
  //     ...reviewForm,
  //     rating: Number(reviewForm.rating),
  //     date: new Date().toISOString(),
  //   };
  //   const updated = [newReview, ...reviews];
  //   setReviews(updated);
  //   localStorage.setItem(`product-reviews-${slug}` , JSON.stringify(updated));
  //   setReviewForm({ name: '', comment: '', rating: 5 });
  // };

  // Types d'autocollants
  const stickerTypes = [
    'cute', 'marvel', 'picture art', 'word in english', 'terme doctor',
    'retro typewriter style motivation', 'DIY Phrase in english', 'Notebooks',
    'type One piece', 'type JJk', 'Warning', 'Meme', 'Bleach', 'Demon slayer',
    'HunterXhunter', 'MOKONG TRAVEL', 'Alphabet', 'Animals', 'Food', 'Nature', 'Sport', 'Music', 'Travel', 'Space', 'Love'
  ];

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-brand-light">
        <h1 className="text-3xl font-bold mb-4">Produit introuvable</h1>
        <button onClick={() => navigate(-1)} className="bg-brand-accent text-white px-6 py-2 rounded-lg font-bold">Retour</button>
      </div>
    );
  }

  // Prix dynamique pour les autocollants et COD Point
  let dynamicPrice = product.price;
  if (product.slug === 'autocollants-gaming') {
    dynamicPrice = pack === '30' ? 2500 : 3500;
  }
  if (product.slug === 'cod-point-cp') {
    const found = product.options.find(opt => opt.label === cpOption);
    dynamicPrice = found ? found.price : product.options[0].price;
  }

  return (
    <section 
      className="min-h-screen flex items-center justify-center bg-brand-dark px-4 py-16 pt-32 md:pt-36 relative overflow-hidden"
      style={{
        background: `url('${backgroundImages[bgImageIndex]}') center/cover no-repeat`,
      }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

      <motion.div
        className="w-full max-w-4xl bg-brand-dark/90 rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border-2 border-brand-accent/60 glassmorphism relative z-10"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      >
        {/* Image */}
        <div className="md:w-1/2 flex items-center justify-center bg-black/40 p-8 md:p-12">
          <img src={product.img} alt={product.alt} className="w-72 h-72 object-cover rounded-2xl border-2 border-brand-accent shadow-lg" />
        </div>
        {/* Infos */}
        <div className="flex-1 flex flex-col justify-center p-8 md:p-12">
          <h1 className="font-orbitron text-4xl md:text-5xl text-brand-light font-bold mb-2">{product.name}</h1>
          
          {/* Badge "À venir" pour les autocollants */}
          {product.slug === 'autocollants-gaming' && (
            <div className="mb-4">
              <span className="inline-block bg-gradient-to-r from-brand-accent to-red-600 text-white px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider border border-white/20 shadow-lg shadow-brand-accent/30">
                🚀 À Venir
              </span>
            </div>
          )}
          
          <div className="text-brand-accent text-2xl font-bold mb-3">{dynamicPrice} FCFA</div>
          <p className="text-gray-300 text-base mb-4 leading-relaxed max-w-xl">{product.description}</p>
          <ul className="text-gray-400 text-sm mb-6 w-full max-w-lg list-disc list-inside">
            {product.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          {/* Options spécifiques pour les autocollants */}
          {product.slug === 'autocollants-gaming' && (
            <>
              {/* Système de vote */}
              <div className="mb-8 p-6 bg-gradient-to-r from-brand-accent/20 to-red-500/20 border border-brand-accent/30 rounded-2xl backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  🗳️ Votez pour l'ajout des autocollants !
                </h3>
                <p className="text-gray-300 mb-4">
                  Votre vote est crucial pour décider si nous ajoutons les autocollants gaming à notre catalogue.
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-brand-accent">{voteCount}</div>
                    <div className="text-sm text-gray-400">Votes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">Objectif: 100</div>
                    <div className="text-sm text-gray-400">votes pour l'ajout</div>
                  </div>
                </div>
                
                {/* Barre de progression */}
                <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
                  <div 
                    className="bg-gradient-to-r from-brand-accent to-red-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((voteCount / 100) * 100, 100)}%` }}
                  ></div>
                </div>
                
                <button
                  onClick={handleVote}
                  disabled={hasVoted}
                  className={`w-full py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
                    hasVoted 
                      ? 'bg-green-600 text-white cursor-not-allowed' 
                      : 'bg-gradient-to-r from-brand-accent to-red-600 text-white hover:from-red-600 hover:to-brand-accent transform hover:scale-105'
                  }`}
                >
                  {hasVoted ? '✅ Voté !' : '🗳️ Je vote pour les autocollants !'}
                </button>
                
                {hasVoted && (
                  <p className="text-green-400 text-sm text-center mt-2">
                    Merci pour votre vote ! Vous serez notifié quand les autocollants seront disponibles.
                  </p>
                )}
              </div>
              
              {/* Sélecteur de pack (désactivé) */}
              <div className="flex items-center gap-4 mb-6 opacity-50">
                <label className="text-brand-light font-semibold">Pack :</label>
                <button
                  className="px-4 py-2 rounded-lg border text-base font-bold bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed"
                  disabled
                >
                  30 (2500 FCFA)
                </button>
                <button
                  className="px-4 py-2 rounded-lg border text-base font-bold bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed"
                  disabled
                >
                  50 (3500 FCFA)
                </button>
              </div>
              
              {/* Onglets types d'autocollants (désactivés) */}
              <div className="flex flex-wrap gap-2 mb-8 opacity-50">
                {stickerTypes.slice(0, 8).map(type => (
                  <button
                    key={type}
                    className="px-3 py-1 rounded-full border text-xs md:text-sm font-semibold bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed"
                    disabled
                  >
                    {type}
                  </button>
                ))}
              </div>
            </>
          )}
          {/* Options spécifiques pour COD Point (CP) */}
          {product.slug === 'cod-point-cp' && (
            <div className="mb-8">
              <label className="text-brand-light font-semibold block mb-2">Choisissez votre pack :</label>
              <div className="flex flex-wrap gap-2">
                {product.options.map(opt => (
                  <button
                    key={opt.label}
                    className={`px-4 py-2 rounded-lg border text-base font-bold transition-all duration-200 ${cpOption === opt.label ? 'bg-brand-accent text-white border-brand-accent' : 'bg-black/40 text-brand-accent border-brand-accent/40'}`}
                    onClick={() => setCpOption(opt.label)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              
              {/* Information sur le taux de change */}
              <div className="mt-6 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-400 text-lg">⚠️</span>
                  <h3 className="text-yellow-400 font-bold text-lg">Information Importante</h3>
                </div>
                <p className="text-white font-medium">
                  <span className="text-yellow-400 font-bold">La boutique fait 1 dollar à 1000 FCFA</span> à cause des taxes et des frais de transfert.
                </p>
              </div>
            </div>
          )}
          {/* Bloc quantité : affiché sauf pour COD Point (CP) */}
          {product.slug !== 'cod-point-cp' && (
            <div className="flex items-center gap-3 mb-8">
              <label htmlFor="qty" className="text-brand-light font-semibold">Quantité :</label>
              <input
                id="qty"
                type="number"
                min={1}
                max={10}
                value={qty}
                onChange={e => setQty(Number(e.target.value))}
                className="w-20 rounded bg-black/60 border border-brand-accent/40 text-brand-light px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-brand-accent text-lg"
              />
            </div>
          )}
          {product.slug === 'autocollants-gaming' ? (
            <button
              className="w-full bg-gray-600 text-gray-400 font-bold py-4 px-8 rounded-xl text-xl cursor-not-allowed mb-2"
              disabled
            >
              🔒 Produit à venir
            </button>
          ) : (
            <button
              className="w-full bg-brand-accent text-white font-bold py-4 px-8 rounded-xl text-xl hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30 mb-2"
              onClick={() => {
                addToCart({ ...product, price: dynamicPrice, pack, type: tab, cpOption }, qty);
                if (cart.length === 0) {
                  navigate('/panier');
                } else {
                  triggerCartAnimation();
                }
              }}
            >
              Ajouter au panier
            </button>
          )}
          <button
            className="w-full mt-2 bg-black/40 text-brand-accent font-bold py-2 px-8 rounded-xl text-base hover:bg-brand-accent hover:text-white transition-all duration-300"
            onClick={() => {
              navigate('/');
              // Attendre que la page se charge puis scroll vers la section produits
              setTimeout(() => {
                const productsSection = document.getElementById('products');
                if (productsSection) {
                  productsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }, 100);
            }}
          >
            Retour à la boutique
          </button>

          {/* Bloc Avis Clients supprimé */}
        </div>
      </motion.div>
    </section>
  );
} 