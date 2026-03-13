import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import About from './components/About';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import { CartProvider } from './CartContext';
import { MOCK_PRODUCTS } from './constants';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'Todos' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <CartProvider>
      <div className="min-h-screen bg-black text-white selection:bg-amber-500 selection:text-black">
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#18181b',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '0',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }
        }} />
        
        <Navbar 
          onOpenCart={() => setIsCartOpen(true)} 
          onOpenAdmin={() => setIsAdminOpen(true)} 
        />
        
        <main>
          <Hero />

          <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="text-amber-500 uppercase tracking-[0.3em] text-xs mb-4"
                >
                  Curadoria Exclusiva
                </motion.p>
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl font-serif"
                >
                  Destaques da Temporada
                </motion.h2>
              </div>

              <div className="flex flex-wrap gap-4">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all ${
                      selectedCategory === cat 
                        ? 'bg-amber-500 border-amber-500 text-black font-bold' 
                        : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          <About />

          <section className="py-24 bg-zinc-950 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-serif mb-8 italic">"O luxo não é o oposto da pobreza, mas o oposto da vulgaridade."</h2>
              <p className="text-amber-500 uppercase tracking-widest text-sm font-medium">— Coco Chanel</p>
            </div>
          </section>
        </main>

        <Footer />

        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default App;
