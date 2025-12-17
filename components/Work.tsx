import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';

const projects: ProjectItem[] = [
  {
    title: "Automated Revenue Forecasting Model",
    category: "Financial Engineering",
    tools: ["Python", "Excel", "SQL"],
    description: "Reduced monthly forecasting time by 75% through an integrated Python-SQL pipeline processing 2M+ transaction rows.",
    image: "https://picsum.photos/800/600?grayscale"
  },
  {
    title: "Enterprise KPI Dashboard",
    category: "Business Intelligence",
    tools: ["Power BI", "DAX", "Azure"],
    description: "Centralized executive reporting system consolidating data from Salesforce, SAP, and Netsuite for real-time decision making.",
    image: "https://picsum.photos/800/601?grayscale"
  },
  {
    title: "Inventory Optimization Algo",
    category: "Data Science",
    tools: ["R", "Tableau", "Snowflake"],
    description: "Developed a predictive model for inventory management that reduced carrying costs by 15% in Q3 2023.",
    image: "https://picsum.photos/800/602?grayscale"
  }
];

const Work: React.FC = () => {
  return (
    <section id="work" className="py-32 bg-surface text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 border-b border-white/10 pb-8 flex justify-between items-end">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="font-serif text-5xl md:text-7xl"
          >
            Selected <span className="block italic text-neutral-600">Works</span>
          </motion.h2>
          <span className="hidden md:block text-neutral-500 uppercase tracking-widest text-sm">Case Studies 2021-2024</span>
        </div>

        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group flex flex-col md:flex-row gap-12 items-center"
            >
              {/* Image Section */}
              <div className={`w-full md:w-3/5 overflow-hidden relative ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7 }}
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                  />
                </div>
                {/* Overlay Text */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-sm uppercase tracking-widest border border-white/20">View Case Study</span>
                </div>
              </div>

              {/* Content Section */}
              <div className={`w-full md:w-2/5 ${index % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                <span className="text-accent text-xs tracking-widest uppercase mb-4 block">{project.category}</span>
                <h3 className="font-serif text-3xl md:text-4xl mb-6 group-hover:text-white text-neutral-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-400 leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className={`flex flex-wrap gap-3 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                  {project.tools.map((tool) => (
                    <span key={tool} className="px-3 py-1 border border-white/10 rounded-full text-xs text-neutral-500 uppercase tracking-wide">
                      {tool}
                    </span>
                  ))}
                </div>
                <button className={`mt-8 flex items-center gap-2 text-sm uppercase tracking-widest hover:text-accent transition-colors ${index % 2 === 1 ? 'md:ml-auto' : ''}`}>
                  See Details <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;