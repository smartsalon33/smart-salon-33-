import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2000" 
            alt="Barbershop Interior" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-white mb-4"
          >
            Our <span className="text-gold-500 italic">Story</span>
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert prose-lg max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-serif text-3xl text-white mb-6">The Smart Salon 33 Legacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Founded in 2026, Smart Salon 33 was born from a simple belief: every man deserves to look and feel his absolute best. We recognized a gap in the market for truly premium, effective grooming products that don't compromise on quality or style.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800" 
                  alt="Grooming Products" 
                  className="rounded-lg shadow-2xl border border-gray-800"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-serif text-2xl text-gold-500 mb-4">Uncompromising Quality</h3>
                <p className="text-gray-300 mb-4">
                  Our products are meticulously formulated using the finest ingredients sourced from around the globe. We work with master barbers and skincare experts to ensure every item in our collection meets the highest standards of performance.
                </p>
                <p className="text-gray-300">
                  Whether you're maintaining a sharp beard, styling your hair for a crucial meeting, or establishing a solid skincare routine, Smart Salon 33 provides the tools you need for success.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900 p-10 rounded-lg border border-gold-500/20 text-center"
            >
              <h3 className="font-serif text-2xl text-white mb-4">Our Mission</h3>
              <p className="text-xl text-gray-300 italic font-serif">
                "To empower men with the confidence that comes from impeccable grooming, through products that combine classic barbershop traditions with modern innovation."
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
