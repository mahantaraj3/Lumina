import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AbstractLines from './AbstractLines';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-800/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        {/* Animated Lines */}
        <AbstractLines />
      </div>

      <div className="container mx-auto px-6 z-10 relative">
        <motion.div 
          style={{ opacity, y: y2 }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-neutral-300">Open to Work</span>
          </motion.div>

          <h1 className="relative font-serif font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
            <motion.span 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[15vw] md:text-[12rem] lg:text-[14rem]"
            >
              FINANCE
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="absolute -bottom-4 md:bottom-4 right-0 md:right-24 font-serif italic text-3xl md:text-6xl text-accent font-light mix-blend-screen"
            >
              & Automation
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 max-w-xl text-neutral-400 text-lg md:text-xl font-light leading-relaxed"
          >
            Bridging complex financial analysis with data-driven efficiency.
            <br />
            <span className="text-white font-normal">Power BI, Alteryx & Workflow Optimization Expert.</span>
          </motion.p>

          <motion.a
            href="#work"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 group flex items-center gap-4 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            View Portfolio
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;