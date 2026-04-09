import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingBag, Check, Shield, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <h2 className="font-serif text-3xl text-white mb-4">Product Not Found</h2>
        <p className="text-gray-400 mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/shop" className="bg-gold-500 text-black px-6 py-3 rounded-md font-medium">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-square rounded-lg overflow-hidden bg-gray-900 border border-gray-800"
          >
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="text-sm text-gold-500 font-medium tracking-widest uppercase mb-4">
              {product.category}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              {product.name}
            </h1>
            <div className="flex items-end gap-4 mb-6">
              <div className="text-3xl font-medium text-white">
                Rs. {product.price.toFixed(2)}
              </div>
              {product.originalPrice && (
                <div className="text-xl text-gray-500 line-through pb-1">
                  Rs. {product.originalPrice.toFixed(2)}
                </div>
              )}
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-400 mb-3 uppercase tracking-wider">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-700 rounded-md bg-gray-900">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-white font-medium">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={added}
              className={`flex items-center justify-center gap-2 w-full py-4 rounded-md font-bold text-lg tracking-wider uppercase transition-all ${
                added 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gold-500 hover:bg-gold-400 text-black'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-6 h-6" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="w-6 h-6" />
                  Add to Cart - Rs. {(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>

            {/* Features List */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gray-800 pt-8">
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="w-6 h-6 text-gold-500" />
                <span className="text-sm text-gray-400">Secure Checkout</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-gold-500" />
                <span className="text-sm text-gray-400">Fast Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className="w-6 h-6 text-gold-500" />
                <span className="text-sm text-gray-400">30-Day Returns</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
