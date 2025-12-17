import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-background relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Let's <span className="italic text-neutral-600">Collaborate</span>
          </motion.h2>
          <p className="text-neutral-400 text-lg">
            Currently accepting new enterprise projects and consulting opportunities for Q4.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-surface/50 p-8 md:p-12 rounded-2xl border border-white/5 backdrop-blur-sm">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-neutral-500">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-neutral-500">Message</label>
              <textarea 
                rows={4}
                className="w-full bg-background border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-white text-black font-medium rounded-lg hover:bg-accent hover:text-white transition-colors duration-300 mt-4"
            >
              Send Message
            </button>
          </form>

          <div className="mt-12 flex justify-center gap-8 border-t border-white/5 pt-8">
            <a href="#" className="text-neutral-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Mail size={24} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Linkedin size={24} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-neutral-400 hover:text-white hover:scale-110 transition-all duration-300">
                <Github size={24} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;