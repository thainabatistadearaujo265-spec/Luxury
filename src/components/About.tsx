import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Globe, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-amber-500 uppercase tracking-[0.4em] text-xs mb-6 font-medium">Nossa Herança</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              Uma jornada de <span className="italic">elegância</span> e <span className="text-amber-500">propósito</span>
            </h2>
            <div className="space-y-6 text-white/60 leading-relaxed">
              <p>
                Fundada em 1924 nas colinas de Genebra, a Luxury Prime Store nasceu de um desejo simples, porém audacioso: curar o inalcançável. O que começou como um pequeno ateliê de relógios raros evoluiu para o destino global definitivo para o luxo autêntico.
              </p>
              <p>
                Nossa história não é apenas sobre objetos de valor, mas sobre os momentos que eles celebram. Cada peça em nossa coleção é escolhida não apenas por sua marca, mas por sua alma, artesanato e a história que carrega. Acreditamos que o verdadeiro luxo é uma forma de arte que transcende o tempo.
              </p>
              <p>
                Hoje, a Luxury Prime Store continua a ser um farol de sofisticação, conectando os artesãos mais talentosos do mundo aos colecionadores mais exigentes. Nossa missão permanece inalterada: oferecer não apenas produtos, mas legados.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-zinc-900 rounded-sm text-amber-500">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-sm uppercase tracking-widest mb-1">Excelência</h4>
                  <p className="text-white/40 text-xs">Curadoria rigorosa</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-zinc-900 rounded-sm text-amber-500">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-sm uppercase tracking-widest mb-1">Autenticidade</h4>
                  <p className="text-white/40 text-xs">Garantia vitalícia</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10">
              <img
                src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=1000"
                alt="Luxury atelier"
                className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl -z-0" />
            
            <div className="absolute bottom-8 right-8 z-20 bg-zinc-950 p-8 border border-white/10 max-w-[240px]">
              <p className="text-4xl font-serif text-amber-500 mb-2">100+</p>
              <p className="text-white/50 text-[10px] uppercase tracking-widest leading-relaxed">
                Anos de tradição ininterrupta no mercado de alto padrão.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
