import React from 'react';
import { motion } from 'framer-motion';

const AbstractLines: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-screen opacity-60">
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Line 1 - Subtle White */}
        <motion.path
          d="M-100 450 C 300 350, 600 550, 900 450 C 1200 350, 1500 550, 1800 450"
          animate={{
            d: [
              "M-100 450 C 300 350, 600 550, 900 450 C 1200 350, 1500 550, 1800 450",
              "M-100 450 C 300 550, 600 350, 900 450 C 1200 550, 1500 350, 1800 450",
              "M-100 450 C 300 350, 600 550, 900 450 C 1200 350, 1500 550, 1800 450"
            ]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          stroke="url(#gradient-white)"
          strokeWidth="1"
        />

        {/* Line 2 - Accent Color */}
        <motion.path
          d="M-100 500 C 400 600, 800 400, 1200 500 C 1600 600, 2000 400, 2400 500"
          animate={{
            d: [
              "M-100 500 C 400 600, 800 400, 1200 500 C 1600 600, 2000 400, 2400 500",
              "M-100 500 C 400 400, 800 600, 1200 500 C 1600 400, 2000 600, 2400 500",
              "M-100 500 C 400 600, 800 400, 1200 500 C 1600 600, 2000 400, 2400 500"
            ]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          stroke="url(#gradient-accent)"
          strokeWidth="1.5"
          opacity="0.6"
        />

         {/* Line 3 - Another White Layer */}
         <motion.path
          d="M-100 400 C 200 300, 500 500, 800 400 C 1100 300, 1400 500, 1700 400"
          animate={{
            d: [
               "M-100 400 C 200 300, 500 500, 800 400 C 1100 300, 1400 500, 1700 400",
               "M-100 400 C 200 500, 500 300, 800 400 C 1100 500, 1400 300, 1700 400",
               "M-100 400 C 200 300, 500 500, 800 400 C 1100 300, 1400 500, 1700 400"
            ]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          stroke="url(#gradient-white-2)"
          strokeWidth="0.5"
          opacity="0.3"
        />

        <defs>
          <linearGradient id="gradient-white" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.2)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
           <linearGradient id="gradient-white-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="gradient-accent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(45, 212, 191, 0)" />
            <stop offset="50%" stopColor="rgba(45, 212, 191, 0.4)" />
            <stop offset="100%" stopColor="rgba(45, 212, 191, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default AbstractLines;