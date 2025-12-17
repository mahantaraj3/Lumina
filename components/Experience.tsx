import React from 'react';
import { motion } from 'framer-motion';
import { ExperienceItem } from '../types';

const experiences: ExperienceItem[] = [
  {
    company: "Goldman Sachs",
    role: "Senior Financial Analyst",
    period: "2022 - Present",
    description: "Leading a team of 4 analysts to automate monthly reporting packages for the wealth management division. Implemented Alteryx workflows saving 40+ hours monthly."
  },
  {
    company: "Deloitte",
    role: "Data Consultant",
    period: "2019 - 2022",
    description: "Designed BI solutions for Fortune 500 clients. Specialized in migrating legacy Excel financial models to robust SQL/Power BI environments."
  },
  {
    company: "J.P. Morgan",
    role: "Analyst Intern",
    period: "2018 - 2019",
    description: "Assisted in credit risk modeling and portfolio analysis. Developed VBA macros to streamline daily trade reconciliation."
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-background relative overflow-hidden">
        {/* Decorative background blur */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="font-serif text-5xl text-white mb-6">Experience</h2>
            <p className="text-neutral-500 leading-relaxed">
              A timeline of professional milestones and value creation in high-stakes environments.
            </p>
            <a href="/resume.pdf" className="mt-8 inline-block text-accent border-b border-accent/30 pb-1 hover:border-accent transition-all">
              Download Full Resume
            </a>
          </motion.div>
        </div>

        <div className="w-full md:w-2/3 pl-0 md:pl-12 border-l border-white/5 relative">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-16 last:mb-0 group"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[54px] md:-left-[53px] top-2 w-3 h-3 rounded-full bg-neutral-800 border border-neutral-600 group-hover:bg-accent group-hover:border-accent transition-colors duration-300 shadow-[0_0_10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_15px_rgba(45,212,191,0.5)]" />
              
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                <h3 className="text-2xl text-white font-medium group-hover:text-accent transition-colors">{exp.company}</h3>
                <span className="text-sm text-neutral-500 font-mono mt-1 sm:mt-0">{exp.period}</span>
              </div>
              <p className="text-lg text-neutral-300 mb-4 font-serif italic">{exp.role}</p>
              <p className="text-neutral-400 leading-relaxed max-w-xl">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;