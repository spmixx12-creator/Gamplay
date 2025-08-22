import React, { useState } from 'react';
import { useCart } from '@/lib/CartContext';

const steps = [
  "Informations Personnelles",
  "Adresse et Livraison",
  "Validation"
];

export default function Checkout() {
  const [step, setStep] = useState(0);
  const { cart } = useCart();
  const total = cart.reduce((sum, item) => {
    const priceNum = typeof item.price === 'string' ? parseInt(item.price.replace(/[^\d]/g, '')) : item.price;
    return sum + priceNum * (item.qty || 1);
  }, 0);
  
  // Vérifier si le panier ne contient que des COD points
  const hasOnlyCodPoints = cart.length > 0 && cart.every(item => item.name === 'COD Point (CP)');
  const livraison = hasOnlyCodPoints ? 0 : 500;
  const totalTTC = total + livraison;

  // États pour les champs du formulaire
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [adresse, setAdresse] = useState("");
  const [ville, setVille] = useState("");
  const [date, setDate] = useState("");
  const [heure, setHeure] = useState("");
  const [minute, setMinute] = useState("");

  // Ajout de la validation des champs requis pour chaque étape
  const isStep0Valid = prenom.trim() && nom.trim() && tel.trim() && whatsapp.trim() && email.trim();
  const isStep1Valid = adresse.trim() && ville.trim() && date.trim() && heure.trim() && minute.trim();

  function getWhatsappMessage() {
    let message = `NOUVELLE COMMANDE GAMPLAY\n\n`;
    message += `👤 INFORMATIONS CLIENT\n`;
    message += `Nom: ${prenom || ''} ${nom || ''}\n`;
    message += `Téléphone: ${tel || ''}\n`;
    message += `WhatsApp: ${whatsapp || ''}\n`;
    message += `Email: ${email || ''}\n\n`;
    message += `📍 ADRESSE DE LIVRAISON\n`;
    message += `${adresse || ''}\n`;
    message += `${ville || ''}\n\n`;
    message += `📅 DÉTAILS DE LIVRAISON\n`;
    message += `Date: ${date || ''}\n`;
    message += `Heure: ${(heure ? heure.padStart(2, '0') : '')}${minute ? 'h' + minute : ''}\n`;
    message += `🛒 DÉTAILS DE LA COMMANDE\n`;
    cart.forEach(item => {
      let name = item.name;
      if (item.slug === 'cod-point-cp' && item.cpOption) {
        name += ` - ${item.cpOption}`;
      }
      if (item.slug === 'autocollants-gaming') {
        if (item.type && item.pack) {
          name += ` - ${item.type} - Pack ${item.pack}`;
        } else if (item.type) {
          name += ` - ${item.type}`;
        } else if (item.pack) {
          name += ` - Pack ${item.pack}`;
        }
      }
      message += `• ${item.qty || 1}x ${name} - ${((typeof item.price === 'string' ? parseInt(item.price.replace(/[^\d]/g, '')) : item.price) * (item.qty || 1)).toLocaleString()} fcfa\n`;
    });
    message += `\n💰 RÉCAPITULATIF\n`;
    message += `Sous-total: ${total.toLocaleString()} fcfa\n`;
    if (!hasOnlyCodPoints) {
      message += `Livraison: ${livraison.toLocaleString()} fcfa\n`;
    }
    message += `TOTAL: ${totalTTC.toLocaleString()} fcfa\n\n`;
    message += `💳 MÉTHODE DE PAIEMENT\nCarte Bancaire ou Mobile Money\n\n`;
    message += `📅 DATE ET HEURE\n${date || ''} ${(heure ? heure.padStart(2, '0') : '')}${minute ? 'h' + minute : ''}\n\n`;
    message += `🚚 STATUT\nEn attente de confirmation`;
    return encodeURIComponent(message);
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center py-10 px-2 relative overflow-hidden">
      {/* Background GIF with depth */}
      <div
        className="absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
        style={{
          background: `url('/images/téléchargement th.jpg') center center / cover no-repeat`,
          filter: 'blur(4px) brightness(0.5)',
          transform: 'scale(1.08)',
          willChange: 'transform',
          animation: 'parallaxMove 20s linear infinite alternate',
        }}
      />
      {/* Overlay for extra depth */}
      <div className="absolute inset-0 bg-black/60 z-10 pointer-events-none" />
      <style>{`
        @keyframes parallaxMove {
          0% { transform: scale(1.08) translateY(0px); }
          100% { transform: scale(1.08) translateY(-30px); }
        }
      `}</style>
      {/* Main content */}
      <div className="relative z-20 w-full flex flex-col items-center">
        <h1 className="checkout-title text-2xl md:text-4xl font-orbitron font-bold text-white mb-6 md:mb-10 tracking-wide text-center relative overflow-hidden drop-shadow-lg">
          <span className="shine-random">
            Finalisation de la <span style={{ color: '#D70000' }}>commande</span>
          </span>
        </h1>
        <div className="w-full max-w-5xl flex flex-col md:flex-row gap-4 md:gap-8">
          {/* Formulaire principal */}
          <div className="flex-1 bg-brand-dark/80 rounded-xl shadow p-4 md:p-8">
            <div className="mb-4 md:mb-6">
              <div className="text-xs md:text-sm text-gray-300 mb-1 font-semibold">Étape {step + 1} sur 3 : <span className="text-brand-accent">{steps[step]}</span></div>
              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-accent to-red-700 transition-all duration-500" style={{ width: `${((step + 1) / 3) * 100}%` }} />
              </div>
            </div>
            {/* Étapes */}
            {step === 0 && (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={e => e.preventDefault()}>
                <input className="input-dark" placeholder="Prénom" required value={prenom} onChange={e => setPrenom(e.target.value)} />
                <input className="input-dark" placeholder="Nom" required value={nom} onChange={e => setNom(e.target.value)} />
                <input className="input-dark" placeholder="Email" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
                <input className="input-dark" placeholder="Téléphone" required value={tel} onChange={e => setTel(e.target.value)} />
                <input className="input-dark md:col-span-2" placeholder="Numéro WhatsApp *" required value={whatsapp} onChange={e => setWhatsapp(e.target.value)} />
                <div className="md:col-span-2 text-xs text-gray-400 mt-1">Ce numéro sera utilisé pour vous contacter concernant votre commande</div>
              </form>
            )}
            {step === 1 && (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={e => e.preventDefault()}>
                <input className="input-dark md:col-span-2" placeholder="Indication du lieu de livraison" required value={adresse} onChange={e => setAdresse(e.target.value)} />
                <input className="input-dark" placeholder="Ville" required value={ville} onChange={e => setVille(e.target.value)} />
                <input className="input-dark" placeholder="Date de livraison *" type="date" required value={date} onChange={e => setDate(e.target.value)} />
                <div className="flex gap-2">
                  <select className="input-dark w-1/2" required value={heure} onChange={e => setHeure(e.target.value)}>
                    <option value="" disabled>Heure</option>
                    {Array.from({length: 11}, (_, i) => 9 + i).map(h => (
                      <option key={h} value={h}>{h.toString().padStart(2, '0')}h</option>
                    ))}
                  </select>
                  <select className="input-dark w-1/2" required value={minute} onChange={e => setMinute(e.target.value)}>
                    <option value="" disabled>Minute</option>
                    {['00', '15', '30', '45'].map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2 text-xs text-yellow-700 bg-yellow-100 rounded p-2 mt-2">Livraison disponible de 9h à 19h</div>
              </form>
            )}
            {step === 2 && (
              <div>
                <div className="bg-brand-dark/80 border-l-4 border-brand-accent p-4 mb-4 rounded-lg">
                  <div className="font-bold text-brand-accent mb-1">Paiement Sécurisé</div>
                  <div className="text-sm text-gray-200">Votre commande sera traitée de manière sécurisée. Vous recevrez une confirmation par WhatsApp.</div>
                </div>
                <div className="bg-green-900/30 border-l-4 border-green-500 p-4 mb-4 rounded-lg">
                  <div className="font-bold text-green-400 mb-1">Vérification finale</div>
                  <ul className="text-sm text-green-200 list-disc list-inside">
                    <li>Vos informations personnelles sont complètes</li>
                    <li>Votre adresse de livraison est renseignée</li>
                    <li>Le montant total est correct</li>
                    <li>Paiement sécurisé</li>
                    <li>WhatsApp automatique après paiement</li>
                  </ul>
                </div>
              </div>
            )}
            {/* Navigation étapes */}
            <div className="flex justify-end gap-4 mt-8">
              {step > 0 && (
                <button className="px-6 py-2 rounded-lg bg-gray-800 text-gray-200 font-bold hover:bg-gray-700" onClick={() => setStep(step - 1)}>Précédent</button>
              )}
              {step < 2 ? (
                <button
                  className={`px-6 py-2 rounded-lg font-bold text-white text-center transition-colors duration-200 ${
                    (step === 0 && !isStep0Valid) || (step === 1 && !isStep1Valid)
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-brand-accent to-red-700 hover:from-red-600 hover:to-red-800'
                  }`}
                  onClick={() => {
                    if ((step === 0 && isStep0Valid) || (step === 1 && isStep1Valid)) setStep(step + 1);
                  }}
                  disabled={(step === 0 && !isStep0Valid) || (step === 1 && !isStep1Valid)}
                >
                  Suivant
                </button>
              ) : (
                <a
                  href={`https://wa.me/22953305895?text=${getWhatsappMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 rounded-lg bg-gradient-to-r from-brand-accent to-red-700 text-white font-bold hover:from-red-600 hover:to-red-800 text-center block"
                >
                  Confirmer et Payer
                </a>
              )}
            </div>
          </div>
          {/* Résumé commande */}
          <div className="w-full md:w-80 bg-brand-dark/70 rounded-xl shadow p-4 md:p-6 h-fit mt-4 md:mt-0">
            <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-brand-accent">Votre Commande</h2>
            {cart.length === 0 ? (
              <div className="text-gray-400 italic text-center">Votre panier est vide.</div>
            ) : cart.map((item, i) => {
              let details = '';
              if (item.slug === 'autocollants-gaming') {
                if (item.type && item.pack) {
                  details = `(${item.type} - Pack ${item.pack})`;
                } else if (item.type) {
                  details = `(${item.type})`;
                } else if (item.pack) {
                  details = `(Pack ${item.pack})`;
                }
              }
              if (item.slug === 'cod-point-cp' && item.cpOption) {
                details = `(${item.cpOption})`;
              }
              return (
                <div key={i} className="mb-2">
                  <div className="flex justify-between text-gray-100">
                    <span>{item.qty || 1}x {item.name} {details}</span>
                  </div>
                  <div className="flex justify-between">
                    <span></span>
                    <span className="text-red-500 font-bold">{((typeof item.price === 'string' ? parseInt(item.price.replace(/[^ -9]/g, '')) : item.price) * (item.qty || 1)).toLocaleString()} fcfa</span>
                  </div>
                </div>
              );
            })}
            <div className="flex justify-between mt-4 font-bold text-gray-200">
              <span>Sous-total</span>
              <span className="text-red-500 font-bold">{total.toLocaleString()} fcfa</span>
            </div>
            {!hasOnlyCodPoints && (
              <div className="flex justify-between mb-2 text-gray-200">
                <span>Livraison</span>
                <span className="text-red-500 font-bold">{livraison.toLocaleString()} fcfa</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold mt-2">
              <span className="text-brand-accent">Total TTC</span>
              <span className="text-red-600 font-bold">{totalTTC.toLocaleString()} fcfa</span>
            </div>
            <div className="mt-2 text-xs text-gray-400 text-right italic">NB : Frais de livraison négociables sur WhatsApp selon la distance</div>
            <div className="mt-4 text-green-400 text-sm flex items-center gap-2">
              <span>✔</span> Paiement à la livraison.
            </div>
            <div className="text-blue-400 text-sm flex items-center gap-2">
              <span>⏱</span> Livraison rapide.
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .input-dark {
          border: 1.5px solid #22242a;
          border-radius: 0.5rem;
          padding: 0.65rem 0.9rem;
          font-size: 0.97rem;
          outline: none;
          margin-bottom: 0.5rem;
          background: #181926;
          color: #fff;
          transition: border 0.2s, background 0.2s;
        }
        .input-dark:focus {
          border-color: #d70000;
          background: #23243a;
        }
        @media (max-width: 768px) {
          .input-dark {
            width: 100%;
            font-size: 1.05rem;
            padding: 0.85rem 1.1rem;
          }
          .shine-random {
            font-size: 1.3rem;
          }
        }
        @media (max-width: 480px) {
          .input-dark {
            font-size: 1.08rem;
            padding: 1rem 1.2rem;
          }
          h1, .shine-random {
            font-size: 1.1rem;
          }
        }
        .checkout-title {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          text-align: center;
          text-shadow: 0 2px 8px #000, 0 1px 0 #222;
          margin-top: 2.5rem;
        }
        @media (max-width: 768px) {
          .checkout-title {
            margin-top: 2.8rem;
          }
        }
        @media (max-width: 480px) {
          .checkout-title {
            margin-top: 4.5rem;
          }
        }
      `}</style>
      <style>{`
        @media (max-width: 768px) {
          .max-w-5xl {
            max-width: 100vw !important;
          }
        }
      `}</style>
    </div>
  );
} 