import { ArrowRight, Leaf, Play } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import FloatingParticles from './FloatingParticles';

interface HeroProps {
  onShopClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000"
          alt="Sustainable Lifestyle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-turquoise/80 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      <FloatingParticles />

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="px-4 py-1.5 rounded-full bg-secondary text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-black/10">
              <Leaf className="w-3 h-3" />
              Environmentally Conscious
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tight mb-8"
          >
            Sustainable Living <br />
            <span className="text-secondary italic">Starts Here</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-xl"
          >
            Promoting environmentally conscious living with premium eco-friendly items. 
            Join the EcoLoka movement for a modern and responsible consumption philosophy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <button
              onClick={onShopClick}
              className="group relative px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:bg-secondary hover:text-primary transition-all duration-300 flex items-center gap-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-secondary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative">Shop Now</span>
              <ArrowRight className="w-5 h-5 relative group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="flex items-center gap-4 text-white/90 hover:text-white group transition-colors">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center glass group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-white" />
              </div>
              <span className="font-semibold">Watch Story</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Hero Stats */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 right-12 hidden lg:flex flex-col gap-8 text-white z-10"
      >
        <div className="text-right">
          <p className="text-4xl font-bold text-secondary">2.5M+</p>
          <p className="text-xs uppercase tracking-widest text-white/60 font-medium">Plastic Saved</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-secondary">10k+</p>
          <p className="text-xs uppercase tracking-widest text-white/60 font-medium">Eco Warriors</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-secondary">100%</p>
          <p className="text-xs uppercase tracking-widest text-white/60 font-medium">Sustainable</p>
        </div>
      </motion.div>

      {/* Decorative Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-neutral-50 to-transparent z-10" />
    </section>
  );
};

export default Hero;
