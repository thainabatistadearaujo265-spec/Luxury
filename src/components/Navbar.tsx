import React from 'react';
import { ShoppingBag, User, Menu, Search, X } from 'lucide-react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenAdmin }) => {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button className="text-white lg:hidden">
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-serif tracking-widest text-white font-bold">
            LUXURY <span className="text-amber-500">PRIME</span>
          </h1>
          <div className="hidden lg:flex items-center gap-6 text-sm uppercase tracking-widest text-white/70">
            <a href="#" className="hover:text-amber-500 transition-colors">Início</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Coleções</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Novidades</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Sobre</a>
          </div>
        </div>

        <div className="flex items-center gap-6 text-white">
          <button className="hover:text-amber-500 transition-colors">
            <Search size={20} />
          </button>
          <button onClick={onOpenAdmin} className="hover:text-amber-500 transition-colors">
            <User size={20} />
          </button>
          <button onClick={onOpenCart} className="relative hover:text-amber-500 transition-colors">
            <ShoppingBag size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-amber-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
