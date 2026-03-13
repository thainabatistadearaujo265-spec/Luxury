import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <h2 className="text-2xl font-serif tracking-widest text-white font-bold">
            LUXURY <span className="text-amber-500">PRIME</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed">
            A Luxury Prime Store é o destino definitivo para quem busca exclusividade, sofisticação e o melhor do design mundial. Curadoria impecável para gostos exigentes.
          </p>
          <div className="flex gap-4 text-white/50">
            <Instagram size={20} className="hover:text-amber-500 cursor-pointer transition-colors" />
            <Facebook size={20} className="hover:text-amber-500 cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-amber-500 cursor-pointer transition-colors" />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif uppercase tracking-widest text-sm">Coleções</h3>
          <ul className="space-y-4 text-white/50 text-sm">
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Relógios de Luxo</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Bolsas Premium</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Perfumes Importados</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Joias e Acessórios</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif uppercase tracking-widest text-sm">Suporte</h3>
          <ul className="space-y-4 text-white/50 text-sm">
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Envio e Entregas</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Trocas e Devoluções</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Rastrear Pedido</li>
            <li className="hover:text-amber-500 cursor-pointer transition-colors">Privacidade</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif uppercase tracking-widest text-sm">Contato</h3>
          <ul className="space-y-4 text-white/50 text-sm">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-amber-500" />
              <span>+55 (11) 9999-9999</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-amber-500" />
              <span>contato@luxuryprime.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-amber-500" />
              <span>Av. Paulista, 1000 - SP</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
        <p className="text-white/30 text-[10px] uppercase tracking-widest">
          © 2026 Luxury Prime Store. Todos os direitos reservados.
        </p>
        <div className="flex gap-6">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
