import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import { products } from './data';
import { Page } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const scrollToProducts = () => {
    setCurrentPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative font-sans antialiased text-neutral-900 overflow-x-hidden">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />

      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onShopClick={scrollToProducts} />

            {/* Features Section */}
            <section className="py-24 bg-white relative overflow-hidden">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <ShieldCheck className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Ethically Sourced</h3>
                    <p className="text-neutral-500 font-medium">Every product is verified for ethical labor and sustainable production practices.</p>
                  </div>
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-3xl bg-secondary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-secondary transition-all duration-300">
                      <Heart className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Eco-Friendly Living</h3>
                    <p className="text-neutral-500 font-medium">Join thousands of warriors transitioning to a plastic-free lifestyle with ease.</p>
                  </div>
                  <div className="flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-3xl bg-turquoise/5 flex items-center justify-center text-turquoise mb-8 group-hover:bg-turquoise group-hover:text-white transition-all duration-300">
                      <Sparkles className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
                    <p className="text-neutral-500 font-medium">Sustainability doesn't mean compromising on beauty, durability, or performance.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Products Preview */}
            <section className="py-24 bg-neutral-50">
              <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                  <div>
                    <span className="text-sm font-bold text-primary uppercase tracking-widest mb-4 block">New Arrivals</span>
                    <h2 className="text-4xl md:text-5xl font-black text-neutral-900 leading-[1.1] tracking-tight">
                      Curated For Your <br />
                      <span className="text-primary italic">Sustainable Journey</span>.
                    </h2>
                  </div>
                  <button 
                    onClick={scrollToProducts}
                    className="flex items-center gap-2 font-bold text-primary hover:gap-4 transition-all pb-2 border-b-2 border-primary/20 hover:border-primary"
                  >
                    View All Collections <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.slice(0, 3).map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leaf.png')] opacity-10" />
              <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center text-white max-w-3xl mx-auto">
                  <Leaf className="w-16 h-16 text-secondary mb-8 animate-float" />
                  <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to make a shift?</h2>
                  <p className="text-xl text-white/80 mb-12 font-medium">
                    Start your sustainable journey today with EcoLoka. Get 15% off your first order when you join our newsletter.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <input 
                      type="text" 
                      placeholder="Enter your email" 
                      className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 outline-none text-white placeholder:text-white/50 w-full sm:w-80 font-medium" 
                    />
                    <button className="px-10 py-4 bg-secondary text-primary font-bold rounded-2xl hover:bg-white transition-all shadow-xl">
                      Get Discount
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentPage === 'products' && (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pt-40 pb-24"
          >
            <div className="container mx-auto px-6">
              <div className="text-center mb-20 max-w-2xl mx-auto">
                <span className="text-sm font-bold text-primary uppercase tracking-widest mb-4 block underline underline-offset-8 decoration-secondary decoration-4">The Collective</span>
                <h2 className="text-5xl font-black text-neutral-900 mb-6">Our Full Eco-Collection</h2>
                <p className="text-neutral-500 font-medium text-lg leading-relaxed">
                  Carefully selected items that promote a modern and responsible lifestyle. 
                  Every item in this collection meets our strict sustainability criteria.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <AboutPage />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
