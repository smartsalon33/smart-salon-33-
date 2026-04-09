import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-gold-500/50 transition-colors"
    >
      <Link to={`/product/${product.id}`} className="relative aspect-square overflow-hidden bg-gray-800">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-xs text-gold-500 font-medium tracking-widest uppercase mb-2">
          {product.category}
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-xl text-white mb-2 hover:text-gold-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-400 text-sm line-clamp-2 mb-6 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                Rs. {product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-xl font-medium text-white">
              Rs. {product.price.toFixed(2)}
            </span>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-black px-4 py-2 rounded-md font-medium transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
