import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation des champs obligatoires
    if (!formData.name.trim() || !formData.subject.trim() || !formData.message.trim()) {
      alert('Veuillez remplir tous les champs obligatoires (Nom, Sujet et Message)');
      return;
    }
    
    // Construire le message WhatsApp
    const whatsappMessage = `*Nouveau message de GAMPLAY*

*Nom:* ${formData.name}
*Email:* ${formData.email || 'Non renseigné'}
*Sujet:* ${formData.subject}

*Message:*
${formData.message}

---
Envoyé depuis le site GAMPLAY`;

    // Encoder le message pour l'URL WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Numéro WhatsApp de l'entreprise
    const whatsappNumber = '22953305895'; // +229 53305895
    
    // Créer l'URL WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden pt-32">
      {/* Image de fond */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/images/Cozy Friends Coloring Pages (1).jpg"
          alt="Fond Contact"
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Overlay pour assurer la lisibilité */}
        <div className="absolute inset-0 bg-black/80 pointer-events-none" />
      </div>

      {/* Particules animées */}
      <div className="absolute inset-0 opacity-20 z-10">
        <div className="absolute top-20 left-10 w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-brand-accent rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse delay-2000" />
        <div className="absolute bottom-40 right-1/3 w-1 h-1 bg-brand-accent rounded-full animate-pulse delay-3000" />
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-orbitron">
            Contactez <span className="text-brand-accent">GAMPLAY</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Une question ? Un problème ? Nous sommes là pour vous aider !
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <MessageCircle className="text-brand-accent" />
                Parlons Gaming !
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center">
                    <Phone className="text-brand-accent w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">WhatsApp</h3>
                    <p className="text-gray-300">Réponse rapide en 24h</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center">
                    <Mail className="text-brand-accent w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Support Gaming</h3>
                    <p className="text-gray-300">Experts à votre service</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-accent/20 rounded-full flex items-center justify-center">
                    <MapPin className="text-brand-accent w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Disponible 24/7</h3>
                    <p className="text-gray-300">Pour tous vos besoins gaming</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gradient-to-r from-brand-accent/20 to-red-500/20 border border-brand-accent/30 rounded-lg">
                <h3 className="text-white font-bold mb-2">💡 Conseil Pro</h3>
                <p className="text-gray-300 text-sm">
                  Préparez votre ID de jeu et votre nom d'utilisateur pour un service plus rapide !
                </p>
              </div>
            </div>
          </motion.div>

          {/* Formulaire de contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Send className="text-brand-accent" />
              Envoyez-nous un message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  Votre nom *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all duration-300"
                  placeholder="Votre nom complet"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Votre email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-black/40 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all duration-300"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-semibold mb-2">
                  Sujet *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-white/20 rounded-lg text-white focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all duration-300"
                >
                  <option value="">Choisissez un sujet</option>
                  <option value="Commande de produits">Commande de produits</option>
                  <option value="Achat de CP">Achat de CP</option>
                  <option value="Support technique">Support technique</option>
                  <option value="Question générale">Question générale</option>
                  <option value="Réclamation">Réclamation</option>
                  <option value="Partenariat">Partenariat</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-2">
                  Votre message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-black/40 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all duration-300 resize-none"
                  placeholder="Décrivez votre demande en détail..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-brand-accent to-red-600 text-white font-bold py-4 px-8 rounded-xl hover:from-red-600 hover:to-brand-accent transition-all duration-300 transform hover:scale-105 shadow-lg shadow-brand-accent/30 flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                Envoyer sur WhatsApp
              </button>
            </form>

            <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-400 text-sm font-medium">
                ⚠️ Le message sera envoyé directement sur WhatsApp. Assurez-vous d'avoir WhatsApp installé sur votre appareil.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bouton retour */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => navigate('/')}
            className="bg-black/40 text-brand-accent font-bold py-3 px-8 rounded-xl hover:bg-brand-accent hover:text-white transition-all duration-300"
          >
            Retour à l'accueil
          </button>
        </motion.div>
      </div>
    </section>
  );
} 