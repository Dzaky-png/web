import { Facebook, Instagram, Leaf, Send, Twitter } from 'lucide-react';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-neutral-900 pt-24 pb-12 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Leaf className="text-secondary w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">EcoLoka</span>
            </div>
            <p className="text-neutral-400 leading-relaxed font-medium">
              We promote environmentally conscious living through modern, responsible consumption. 
              Our mission is to make sustainability accessible, stylish, and impactful.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Shop Categories</h4>
            <ul className="flex flex-col gap-4 text-neutral-400 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Organic Fresh Food</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Reusable Home Items</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Eco-Smart Packaging</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainable Fashion</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Bulk Pantry Items</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-neutral-400 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Transparency Report</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Wholesale Inquiries</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Join Eco Movement</h4>
            <p className="text-neutral-400 mb-6 font-medium">Get sustainability tips and exclusive offers.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-neutral-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
              <button className="absolute right-2 top-2 w-12 h-12 bg-primary rounded-xl flex items-center justify-center hover:bg-accent transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-sm font-medium">
            © 2026 EcoLoka Sustainable Living. All rights reserved.
          </p>
          <div className="flex gap-8 text-neutral-500 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
