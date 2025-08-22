import React from 'react';

const Promo = () => {
  const promoText = "LIVRAISON RAPIDE DANS COTONOU / PROMOTION BIENTôT DISPONIBLE";
  const repeatedText = Array(8).fill(promoText).join(" — ");

  return (
    <section className="py-4 bg-brand-accent overflow-hidden">
      <div className="relative flex">
        <div className="animate-marquee whitespace-nowrap flex">
          <span className="text-lg font-bold text-brand-dark uppercase tracking-wider mx-4">{repeatedText}</span>
        </div>
        <div className="absolute top-0 animate-marquee whitespace-nowrap flex">
          <span className="text-lg font-bold text-brand-dark uppercase tracking-wider mx-4">{repeatedText}</span>
        </div>
      </div>
    </section>
  );
};

export default Promo;