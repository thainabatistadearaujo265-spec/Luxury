import React, { useState } from 'react';
import { X, Plus, Package, ShoppingBag, Settings, Trash2, Edit } from 'lucide-react';
import { Product, Order } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-[100] flex flex-col"
        >
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-950">
            <div className="flex items-center gap-8">
              <h2 className="text-xl font-serif text-white uppercase tracking-widest">Painel Administrativo</h2>
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest transition-all ${
                    activeTab === 'products' ? 'bg-amber-500 text-black font-bold' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Produtos
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 text-xs uppercase tracking-widest transition-all ${
                    activeTab === 'orders' ? 'bg-amber-500 text-black font-bold' : 'text-white/50 hover:text-white'
                  }`}
                >
                  Pedidos
                </button>
              </div>
            </div>
            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 bg-zinc-900">
            <div className="max-w-6xl mx-auto">
              {activeTab === 'products' ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-white text-lg font-serif">Gerenciar Produtos</h3>
                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-emerald-500 transition-all">
                      <Plus size={16} />
                      Novo Produto
                    </button>
                  </div>

                  <div className="grid gap-4">
                    {products.map(product => (
                      <div key={product.id} className="bg-zinc-950 p-4 border border-white/5 flex items-center gap-6">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-sm" />
                        <div className="flex-1">
                          <h4 className="text-white font-medium">{product.name}</h4>
                          <p className="text-white/40 text-xs">{product.category} • R$ {product.price.toLocaleString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-white/50 hover:text-amber-500 transition-colors">
                            <Edit size={18} />
                          </button>
                          <button className="p-2 text-white/50 hover:text-red-500 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <h3 className="text-white text-lg font-serif">Pedidos Recentes</h3>
                  <div className="bg-zinc-950 border border-white/5 rounded-sm overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/5 text-white/50 uppercase tracking-widest text-[10px]">
                        <tr>
                          <th className="px-6 py-4">ID Pedido</th>
                          <th className="px-6 py-4">Data</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Total</th>
                          <th className="px-6 py-4">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="text-white/70">
                        <tr className="border-t border-white/5">
                          <td className="px-6 py-4 font-mono">#LP-9823</td>
                          <td className="px-6 py-4">12/03/2026</td>
                          <td className="px-6 py-4">
                            <span className="px-2 py-1 bg-amber-500/20 text-amber-500 text-[10px] font-bold uppercase">Processando</span>
                          </td>
                          <td className="px-6 py-4 font-bold text-white">R$ 35.000</td>
                          <td className="px-6 py-4">
                            <button className="text-amber-500 hover:underline text-xs">Ver Detalhes</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdminPanel;
