import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [shippingData, setShippingData] = useState({ name: '', email: '', address: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingData({
      ...shippingData,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const orderDetails = items.map(item => `${item.quantity}x ${item.name} (Rs. ${item.price * item.quantity})`).join('\n');
    const shippingCost = totalPrice > 5000 ? 0 : 500;
    const finalTotal = totalPrice + shippingCost;

    try {
      const response = await fetch('https://formspree.io/f/mykbaeoe', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          subject: `New Order from ${shippingData.name}`,
          name: shippingData.name,
          email: shippingData.email,
          address: shippingData.address,
          orderSummary: orderDetails,
          subtotal: `Rs. ${totalPrice.toFixed(2)}`,
          shipping: `Rs. ${shippingCost.toFixed(2)}`,
          total: `Rs. ${finalTotal.toFixed(2)}`
        })
      });

      if (response.ok) {
        setOrderComplete(true);
        clearCart();
      } else {
        alert("There was a problem processing your order. Please try again.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("There was a problem processing your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-gold-500" />
        </div>
        <h2 className="font-serif text-4xl text-white mb-4">Order Confirmed!</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Thank you for shopping with Smart Salon 33. Your premium grooming products will be on their way soon.
        </p>
        <Link to="/shop" className="bg-gold-500 text-black px-8 py-3 rounded-md font-bold tracking-wider uppercase hover:bg-gold-400 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-700 mb-6" />
        <h2 className="font-serif text-3xl text-white mb-4">Your Cart is Empty</h2>
        <p className="text-gray-400 mb-8">Looks like you haven't added any products to your cart yet.</p>
        <Link to="/shop" className="bg-gold-500 text-black px-8 py-3 rounded-md font-bold tracking-wider uppercase hover:bg-gold-400 transition-colors">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-white mb-10">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col sm:flex-row items-center gap-6 bg-gray-900 p-4 rounded-lg border border-gray-800"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-md overflow-hidden bg-gray-800">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-grow flex flex-col text-center sm:text-left w-full">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-serif text-xl text-white">{item.name}</h3>
                      <p className="text-sm text-gold-500">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-red-500 transition-colors p-2"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4">
                    <div className="flex items-center border border-gray-700 rounded-md bg-black">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 text-gray-400 hover:text-white transition-colors"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-white text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 text-gray-400 hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-lg font-medium text-white">
                      Rs. {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary / Checkout Form */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 sticky top-24">
              <h3 className="font-serif text-2xl text-white mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 text-gray-300 border-b border-gray-800 pb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{totalPrice > 5000 ? 'Free' : 'Rs. 500.00'}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-xl pt-4 border-t border-gray-800">
                  <span>Total</span>
                  <span className="text-gold-500">
                    Rs. {(totalPrice + (totalPrice > 5000 ? 0 : 500)).toFixed(2)}
                  </span>
                </div>
              </div>

              {!isCheckingOut ? (
                <button 
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-black py-4 rounded-md font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <h4 className="font-medium text-white mb-2">Shipping Details</h4>
                  <input
                    type="text"
                    name="name"
                    required
                    value={shippingData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className="w-full bg-black border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-gold-500"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    value={shippingData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    className="w-full bg-black border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-gold-500"
                  />
                  <input
                    type="text"
                    name="address"
                    required
                    value={shippingData.address}
                    onChange={handleInputChange}
                    placeholder="Shipping Address"
                    className="w-full bg-black border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-gold-500"
                  />
                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 rounded-md font-bold tracking-wider uppercase transition-colors ${
                        isSubmitting ? 'bg-gray-600 text-gray-300' : 'bg-gold-500 hover:bg-gold-400 text-black'
                      }`}
                    >
                      {isSubmitting ? 'Processing...' : 'Place Order'}
                    </button>
                    <button 
                      type="button"
                      onClick={() => setIsCheckingOut(false)}
                      className="w-full mt-2 text-gray-400 hover:text-white py-2 text-sm transition-colors"
                    >
                      Back to Cart
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
