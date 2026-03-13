import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-zinc-900 border border-white/5 overflow-hidden rounded-sm hover:border-amber-500/30 transition-all duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-amber-500 text-black text-[10px] font-bold px-2 py-1 uppercase tracking-tighter">
            -{product.discount}%
          </span>
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button
            onClick={() => addToCart(product)}
            className="p-4 bg-white text-black rounded-full hover:bg-amber-500 transition-colors"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      <div className="p-6">
        <p className="text-[10px] text-amber-500 uppercase tracking-widest mb-2">{product.category}</p>
        <h3 className="text-white font-serif text-lg mb-2 group-hover:text-amber-500 transition-colors">{product.name}</h3>
        <p className="text-white/50 text-xs line-clamp-2 mb-4 h-8">{product.description}</p>
        
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(product.rating) ? "fill-amber-500 text-amber-500" : "text-zinc-700"}
            />
          ))}
          <span className="text-zinc-500 text-[10px] ml-1">({product.rating.toFixed(1)})</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-zinc-500 text-xs line-through">R$ {product.originalPrice.toLocaleString()}</p>
            <p className="text-white font-bold text-xl">R$ {product.price.toLocaleString()}</p>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="text-[10px] uppercase tracking-widest text-amber-500 font-bold hover:text-amber-400 transition-colors"
          >
            Compra Rápida
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
