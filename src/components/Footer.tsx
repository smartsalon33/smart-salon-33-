import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gold-500/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img 
                src="https://drive.google.com/uc?export=view&id=1yXf6jMrqvoiaL5MEZAm8fwqof7kIi6db" 
                alt="Smart Salon 33 Logo" 
                className="w-10 h-10 object-cover rounded-full border border-gold-500/50"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                SMART SALON <span className="text-gold-500">33</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-md mb-6 leading-relaxed">
              Premium men's grooming products designed for the modern gentleman. 
              Elevate your daily routine with our luxurious collection of hair, 
              beard, and skincare essentials.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-6 tracking-wider">QUICK LINKS</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-gold-500 transition-colors">Shop All</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-gold-500 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-gold-500 transition-colors">Contact</Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-gold-500 transition-colors">Cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-6 tracking-wider">CONTACT</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Smart Salon 33 Branch 2</li>
              <li>Near Red Apple and Saleeqa Mall</li>
              <li>Block 2 Clifton, Karachi</li>
              <li>rashidsmart33@gmail.com</li>
              <li>03352260715</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Smart Salon 33 – All Rights Reserved
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
