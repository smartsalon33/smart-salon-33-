import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const featuredProducts = products.filter(p => p.category === 'Smart Perfume').slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg9uFIM9eL2rOsxYG0wI5MZ1hZD_WFwk_qaL3c0akRtr_8TuoBU34-AZwWR5YVo8njtyby1WoOTzAafgysr5VP6GDgOdxlLSrcS8yCBbEmAg7GYV5YV3mWybbDJxr4q2m32g39gXuPMW8DvKX-2DeqmA5FzQ7vs7sgtJpuB0TsmdCEalsVE3GS0tLmKg0b2/w517-h289/IMG_3669.PNG" 
            alt="Smart Salon 33 Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-1/2 text-left">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
              >
                UPGRADE YOUR STYLE. <br/>
                <span className="text-gold-500 italic">UPGRADE YOUR CONFIDENCE.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl uppercase tracking-wide"
              >
                SMART SALON 33 – GROOMING THAT DEFINES YOU.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link 
                  to="/shop" 
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-black px-8 py-4 rounded-md font-bold tracking-wider uppercase transition-all hover:scale-105"
                >
                  Shop Collection
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-full md:w-1/2 flex justify-center md:justify-end"
            >
              <img 
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgABdHCaKUfBG6UrJcbJ7ZSH-hwau7yhH8xzr-aB-8LZ4Af-keub2xxxY2rwH8nkx__G8AajK67kPKgDB7niPvdfxH4UP_O1LmwcEXjUSTglkixXKkV1WBkJSEzWXioTmqirIw0zg8VxUNIUNXRFA3SKxNXygDqn6uqpsYAwqMAwgonnAGMB-gF3v98KSpa/s320/IMG_1903.PNG" 
                alt="Smart Salon 33 Featured" 
                className="w-full max-w-sm lg:max-w-md rounded-lg shadow-[0_0_40px_rgba(212,175,55,0.15)] border border-gold-500/20 object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900 border-y border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-gold-500" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Premium Quality</h3>
              <p className="text-gray-400">Crafted with the finest ingredients for superior results.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-gold-500" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Satisfaction Guarantee</h3>
              <p className="text-gray-400">100% money-back guarantee if you're not completely satisfied.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center mb-4">
                <Truck className="w-8 h-8 text-gold-500" />
              </div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Fast Shipping</h3>
              <p className="text-gray-400">Free express shipping on all orders over $50.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Smart <span className="text-gold-500 italic">Perfume</span>
              </h2>
              <p className="text-gray-400 max-w-xl">
                Discover our exclusive collection of premium fragrances designed to leave a lasting impression.
              </p>
            </div>
            <Link 
              to="/smart-perfume" 
              className="hidden md:flex items-center gap-2 text-gold-500 hover:text-gold-400 font-medium tracking-wider uppercase transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link 
              to="/smart-perfume" 
              className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 font-medium tracking-wider uppercase transition-colors"
            >
              View All Perfumes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
