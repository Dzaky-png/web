import { motion } from 'motion/react';
import React from 'react';

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/20 blur-xl"
          initial={{
            opacity: 0.1,
            x: Math.random() * 100 + '%',
            y: Math.random() * 100 + '%',
            scale: Math.random() * 1.5 + 0.5,
          }}
          animate={{
            y: ['0%', '100%'],
            x: [Math.random() * 100 + '%', Math.random() * 100 + '%'],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            width: Math.random() * 100 + 50 + 'px',
            height: Math.random() * 100 + 50 + 'px',
          }}
        />
      ))}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`leaf-${i}`}
          className="absolute text-primary/30"
          initial={{
            x: Math.random() * 100 + '%',
            y: -50,
            rotate: 0,
          }}
          animate={{
            y: '110%',
            x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
             <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8.12,20C11,20 14.27,15.5 17,13C17.9,12.18 18.73,11.16 19.18,9.56C19.69,7.74 18.91,5.27 17,2C17.91,5.27 19.69,7.74 17,8Z" opacity="0.4" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingParticles;
