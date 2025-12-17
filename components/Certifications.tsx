import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, TrendingUp } from 'lucide-react';

const certs = [
  { name: "CFA Level II Candidate", issuer: "CFA Institute", icon: TrendingUp },
  { name: "Alteryx Designer Core", issuer: "Alteryx", icon: Award },
  { name: "Microsoft Certified: Power BI Analyst", issuer: "Microsoft", icon: ShieldCheck },
  { name: "Google Data Analytics", issuer: "Google", icon: Award },
];

const Certifications: React.FC = () => {
  return (
    <section className="py-20 bg-surface border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <h3 className="text-sm uppercase tracking-[0.2em] text-neutral-500 mb-12 text-center md:text-left">Accreditations</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-6 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accent/30 transition-colors group"
            >
              <div className="p-3 rounded-full bg-white/5 text-neutral-400 group-hover:text-accent group-hover:bg-accent/10 transition-all">
                <cert.icon size={20} />
              </div>
              <div>
                <h4 className="text-white font-medium text-sm">{cert.name}</h4>
                <p className="text-neutral-500 text-xs mt-1">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;