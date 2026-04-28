import { Leaf, ShieldCheck, Target, Users } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="pt-40 pb-24">
      <div className="container mx-auto px-6">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-bold text-primary uppercase tracking-widest mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-black text-neutral-900 mb-8 leading-tight">
              Rooted in Nature, <span className="text-primary italic">Designed for Life</span>.
            </h2>
            <div className="space-y-6 text-lg text-neutral-600 font-medium leading-relaxed">
              <p>
                EcoLoka was born from a simple observation: modern consumption was drifting away from its natural roots. 
                We saw a world filled with convenience but empty of responsibility.
              </p>
              <p>
                Our name, EcoLoka, represents a "Place of Ecology." A space where every product tells a story of 
                sustainability, from the soil it came from to the recycled packaging it arrives in.
              </p>
              <p>
                The leaf in our logo isn't just an icon; it's our compass. It represents nature's resilience, 
                reminding us that progress shouldn't come at the cost of our planet.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[48px] overflow-hidden rotate-3 shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
                alt="Sustainability Story"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary rounded-full -z-10 blur-3xl opacity-50" />
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary rounded-full -z-10 blur-3xl opacity-30" />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-white rounded-[40px] border border-neutral-100 shadow-xl shadow-neutral-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">
              To empower individuals with stylish, premium eco-friendly alternatives that make sustainable living effortless and inspiring.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-12 bg-white rounded-[40px] border border-neutral-100 shadow-xl shadow-neutral-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group lg:mt-8"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-secondary transition-all">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Community</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">
              Building a global movement of "Eco Warriors" who believe that small, conscious choices lead to monumental positive shifts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-12 bg-white rounded-[40px] border border-neutral-100 shadow-xl shadow-neutral-100 hover:shadow-2xl hover:shadow-primary/5 transition-all group lg:mt-16"
          >
            <div className="w-16 h-16 bg-turquoise/10 rounded-2xl flex items-center justify-center text-turquoise mb-8 group-hover:bg-turquoise group-hover:text-white transition-all">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vow</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">
              100% transparency in our supply chain. Ethical labor, plastic-free shipping, and zero-compromise on quality.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
