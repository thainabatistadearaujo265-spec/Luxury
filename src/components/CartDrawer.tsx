import React from 'react';
import { X, Minus, Plus, Trash2, CreditCard } from 'lucide-react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-zinc-950 z-[70] border-l border-white/10 flex flex-col"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-xl font-serif text-white uppercase tracking-widest">Seu Carrinho</h2>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="text-white/30 uppercase tracking-widest mb-4">Seu carrinho está vazio</p>
                  <button
                    onClick={onClose}
                    className="text-amber-500 border border-amber-500/30 px-6 py-2 hover:bg-amber-500 hover:text-black transition-all"
                  >
                    Continuar Comprando
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-24 bg-zinc-900 rounded-sm overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <h3 className="text-white text-sm font-medium line-clamp-1">{item.name}</h3>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/30 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-amber-500 text-sm font-bold mb-3">R$ {item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-white/10 rounded-sm">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-white/50 hover:text-white"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-white text-xs w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-white/50 hover:text-white"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-zinc-900/50">
                <div className="flex justify-between mb-4">
                  <span className="text-white/50 uppercase tracking-widest text-xs">Subtotal</span>
                  <span className="text-white font-bold">R$ {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between mb-6">
                  <span className="text-white/50 uppercase tracking-widest text-xs">Frete</span>
                  <span className="text-emerald-500 text-xs font-bold uppercase">Grátis (Luxo)</span>
                </div>
                <button className="w-full py-4 bg-amber-500 text-black font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber-400 transition-all">
                  <CreditCard size={18} />
                  Finalizar Compra
                </button>
                <p className="text-center text-[10px] text-white/30 mt-4 uppercase tracking-tighter">
                  Pagamento seguro via Stripe & PayPal
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
