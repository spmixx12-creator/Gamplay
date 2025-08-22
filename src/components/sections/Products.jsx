import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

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
    price: '1500 FCFA',
    description: "Déclenchez vos tirs plus rapidement avec ces gâchettes professionnelles pour mobile.",
    img: '/images/IMG-20250720-WA0002.jpg',
    alt: 'Gâchettes de jeu pour mobile',
    slug: 'gachettes-fps-pro'
  },
  {
    name: 'Autocollants Gaming',
    price: '500 FCFA',
    description: "Personnalisez votre setup avec ces autocollants stylés pour gamers.",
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

export default function Products() {
  const navigate = useNavigate();
  return (
    <section id="products" className="py-24 md:py-32 relative overflow-hidden bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative overflow-hidden drop-shadow-lg">
            <span className="shine-random">
              <span style={{ color: '#111' }}>Accessoires</span> <span style={{ color: '#D70000' }}>Phares</span>
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">Conçus pour la performance, taillés pour la victoire.</p>
        </div>
        {/* Mobile : bandes horizontales alternant noir et rouge selon la charte graphique */}
        <div className="flex flex-col gap-0 sm:hidden">
          {products.map((product, idx) => {
            const bg = idx % 2 === 0 ? 'bg-brand-dark' : 'bg-red-900'; // noir / rouge sombre
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`w-full min-h-[340px] flex flex-row items-stretch ${bg} relative overflow-hidden`}>
                {isEven ? (
                  <>
                    <div className="flex-1 flex flex-col justify-center pl-6 pr-2 py-8 relative z-10">
                      <h3 className="text-3xl font-bold font-orbitron text-white mb-2 leading-tight">{product.name}</h3>
                      <p className="text-brand-accent text-2xl font-semibold mb-2">{product.price}</p>
                      <p className="text-gray-200 text-base mb-6 opacity-90">{product.description}</p>
                      <Button className="px-8 py-3 text-base font-bold bg-white/80 text-black rounded-lg shadow-md hover:bg-white w-fit" onClick={() => navigate(`/produit/${product.slug}`)}>Commander</Button>
                    </div>
                    <div className="flex-shrink-0 w-1/2 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20 z-10"></div>
                      <img 
                        src={product.img} 
                        alt={product.alt} 
                        className="w-full h-full object-cover object-center transform scale-110 transition-transform duration-1000 ease-out hover:scale-125" 
                        style={{
                          transform: `translateX(${Math.sin(idx * 0.5) * 20}px) scale(1.1)`
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex-shrink-0 w-1/2 flex items-center justify-center overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-red-900/20 z-10"></div>
                      <img 
                        src={product.img} 
                        alt={product.alt} 
                        className="w-full h-full object-cover object-center transform scale-110 transition-transform duration-1000 ease-out hover:scale-125" 
                        style={{
                          transform: `translateX(${Math.sin(idx * 0.5) * -20}px) scale(1.1)`
                        }}
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center pr-6 pl-2 py-8 relative z-10">
                      <h3 className="text-3xl font-bold font-orbitron text-white mb-2 leading-tight">{product.name}</h3>
                      <p className="text-brand-accent text-2xl font-semibold mb-2">{product.price}</p>
                      <p className="text-gray-200 text-base mb-6 opacity-90">{product.description}</p>
                      <Button className="px-8 py-3 text-base font-bold bg-white/80 text-black rounded-lg shadow-md hover:bg-white w-fit" onClick={() => navigate(`/produit/${product.slug}`)}>Commander</Button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        {/* Desktop/tablette : grille classique */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-between border border-gray-100">
              <img src={product.img} alt={product.alt} className="w-32 h-32 object-contain mb-4 rounded-xl bg-gray-100" />
              <h3 className="text-xl font-bold font-orbitron text-gray-900 mb-2 text-center">{product.name}</h3>
              <p className="text-brand-accent text-lg font-semibold mb-2">{product.price}</p>
              {product.slug === 'cod-point-cp' ? (
                <p className="text-gray-500 text-center text-base mb-4 opacity-80 hidden sm:block">{product.description}</p>
              ) : (
                <p className="text-gray-500 text-center text-base mb-4 opacity-80">{product.description}</p>
              )}
              <Button className="w-full mt-auto text-black stylish-cta-btn" onClick={() => { navigate(`/produit/${product.slug}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Commander</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}