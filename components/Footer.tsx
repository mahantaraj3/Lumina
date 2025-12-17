import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background py-8 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-neutral-600 text-sm">
          © {new Date().getFullYear()} Lumina. All Rights Reserved.
        </p>
        
        <div className="flex items-center gap-6">
            <span className="text-neutral-700 text-xs tracking-widest uppercase">Designed with Precision</span>
        </div>

        <button 
          onClick={scrollToTop}
          className="group flex items-center gap-2 text-neutral-500 hover:text-white transition-colors text-sm"
        >
          Back to Top
          <div className="p-2 rounded-full border border-white/10 group-hover:border-white group-hover:bg-white group-hover:text-black transition-all">
            <ArrowUp size={14} />
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;