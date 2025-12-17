import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Database, Cpu, Workflow } from 'lucide-react';
import { ExpertiseItem } from '../types';

const expertiseData: ExpertiseItem[] = [
  {
    title: "Financial Analysis",
    description: "Advanced modeling, forecasting, and variance analysis to drive strategic decision-making.",
    icon: BarChart3
  },
  {
    title: "Data Automation",
    description: "Eliminating manual redundancy through Python scripts and SQL database optimization.",
    icon: Database
  },
  {
    title: "Business Intelligence",
    description: "Creating dynamic Power BI dashboards that translate raw data into actionable insights.",
    icon: Cpu
  },
  {
    title: "Workflow Optimization",
    description: "Streamlining operational processes using Alteryx and RPA tools for maximum efficiency.",
    icon: Workflow
  }
];

const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-white mb-6 md:mb-0"
          >
            Core <br /><span className="text-neutral-500 italic">Expertise</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-neutral-400"
          >
            <p>I combine traditional financial acumen with modern data engineering to build systems that scale.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              
              <div className="mb-8 text-neutral-400 group-hover:text-accent transition-colors duration-300">
                <item.icon size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl text-white font-medium mb-4">{item.title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;