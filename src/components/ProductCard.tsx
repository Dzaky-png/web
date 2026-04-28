import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-white rounded-[32px] overflow-hidden border border-neutral-100 p-3 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
    >
      <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">
            {product.badge}
          </span>
        </div>
        <button className="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl shadow-primary/20">
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
      
      <div className="px-4 pb-4">
        <span className="text-[10px] font-bold text-turquoise uppercase tracking-widest mb-1 block">
          {product.category}
        </span>
        <h3 className="text-xl font-bold text-neutral-800 mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-neutral-500 line-clamp-2 mb-4 leading-relaxed font-medium">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-black text-neutral-900">${product.price.toFixed(2)}</span>
          <button className="text-sm font-bold text-primary hover:underline transition-all">
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
