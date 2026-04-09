import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // 1. Send data to Formspree
      const response = await fetch('https://formspree.io/f/mykbaeoe', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.subject,
          details: formData.message
        })
      });

      if (response.ok) {
        setSubmitted(true);
        
        // 2. Redirect to WhatsApp with pre-filled message
        const whatsappMessage = `*New Booking Request*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Service:* ${formData.subject}%0A*Details:* ${formData.message}`;
        const whatsappUrl = `https://wa.me/923352260715?text=${whatsappMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
      } else {
        alert("There was a problem submitting your booking. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was a problem submitting your booking. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Get in <span className="text-gold-500 italic">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Have a question about our products or your order? We're here to help.
            Reach out to us using the form below or through our contact details.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
              <h3 className="font-serif text-2xl text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold-500/10 rounded-full">
                    <Phone className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-white font-medium">03352260715</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold-500/10 rounded-full">
                    <Mail className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Email</p>
                    <p className="text-white font-medium">rashidsmart33@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gold-500/10 rounded-full">
                    <MapPin className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Location</p>
                    <p className="text-white font-medium">Smart Salon 33 Branch 2<br/>Near Red Apple and Saleeqa Mall, Block 2 Clifton, Karachi</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-800">
                <a 
                  href="https://wa.me/923352260715" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-md font-medium transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-lg border border-gray-800">
              <h3 className="font-serif text-2xl text-white mb-6">Booking Now</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Service Required</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-black border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="Haircut, Beard Trim, etc."
                />
              </div>
              
              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Preferred Date & Time / Additional Notes</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-black border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="I would like to book an appointment for..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 rounded-md font-bold tracking-wider uppercase transition-all ${
                  submitted 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gold-500 hover:bg-gold-400 text-black'
                }`}
              >
                {submitted ? 'Booking Request Sent!' : 'Book Now'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
