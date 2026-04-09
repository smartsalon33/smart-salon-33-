import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { signInWithGoogle, logout } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();
  const { user } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Smart Perfume', path: '/smart-perfume' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj3cQ8tOUDafB3AcMGIRimNpimShEWkhuiF3kOgM89wU0aHJBQsmBQRecWT2tai5jnM2Gl8OvFmKhVp4s8_mT6rnVRNlkboQsShkjUu85v5j1itkg1xvEVkpXjTTWVHRXeX3cgUGar2TzGpQSnQ6bPEIMsRbKAzi6qb9xDWDq33OM8-ayRohWYNZ9l3gOf8/s320/33.PNG" 
              alt="Smart Salon 33 Logo" 
              className="h-14 w-auto object-contain rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="font-serif text-2xl font-bold tracking-wider text-white">
              SMART SALON <span className="text-gold-500">33</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-widest uppercase transition-colors hover:text-gold-400",
                  isActive(link.path) ? "text-gold-500" : "text-gray-300"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Cart & Auth & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-gold-500/50" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center border border-gold-500/50">
                    <UserIcon className="w-4 h-4 text-gold-500" />
                  </div>
                )}
                <button 
                  onClick={logout}
                  className="text-sm font-medium text-gray-300 hover:text-gold-400 transition-colors flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden lg:inline">Logout</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={signInWithGoogle}
                className="hidden md:flex items-center gap-2 text-sm font-medium text-black bg-gold-500 hover:bg-gold-400 px-4 py-2 rounded-md transition-colors uppercase tracking-wider"
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
            )}

            <Link to="/cart" className="relative p-2 text-gray-300 hover:text-gold-400 transition-colors">
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/4 -translate-y-1/4 bg-gold-500 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-gold-400 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-900 border-b border-gold-500/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-4 text-base font-medium tracking-widest uppercase border-b border-gray-800",
                    isActive(link.path) ? "text-gold-500" : "text-gray-300 hover:text-gold-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile Auth */}
              <div className="pt-4 pb-2">
                {user ? (
                  <div className="flex items-center justify-between px-3 py-2">
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full border border-gold-500/50" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gold-500/50">
                          <UserIcon className="w-5 h-5 text-gold-500" />
                        </div>
                      )}
                      <span className="text-gray-300 font-medium">{user.displayName || 'User'}</span>
                    </div>
                    <button 
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <LogOut className="w-6 h-6" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => { signInWithGoogle(); setIsOpen(false); }}
                    className="w-full flex items-center justify-center gap-2 text-base font-medium text-black bg-gold-500 hover:bg-gold-400 px-4 py-3 rounded-md transition-colors uppercase tracking-wider mt-2"
                  >
                    <LogIn className="w-5 h-5" />
                    Login with Google
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
