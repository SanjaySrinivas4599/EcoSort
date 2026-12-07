import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, RefreshCw, HeartPulse, ArrowRight } from 'lucide-react';

interface WhySegregateProps {
  onNavigateToExplore?: () => void;
}

export const WhySegregate: React.FC<WhySegregateProps> = ({ onNavigateToExplore }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
      <div className="bg-[#0b2413]/95 border border-emerald-800/60 text-white rounded-3xl p-8 sm:p-12 shadow-lg relative overflow-hidden">
        
        {/* Subtle background glow effect */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-semibold mb-4 border border-emerald-700/50">
              <span>SDG 11 · Sustainable Cities & Communities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-white">
              Why Source Segregation Matters
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Proper waste sorting at the point of origin transforms municipal management, reduces landfill burdens, and powers circular economies worldwide.
            </p>
          </div>

          <motion.button
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigateToExplore?.()}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md cursor-pointer flex-shrink-0 group"
          >
            <span>Explore Waste Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => onNavigateToExplore?.()}
            className="bg-[#07190c] border border-emerald-800/60 hover:border-emerald-500/80 rounded-2xl p-6 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">Divert From Landfills</h3>
              <ArrowRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Prevents organic matter from trapped decomposition, drastically reducing greenhouse methane emissions and toxic leachate.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => onNavigateToExplore?.()}
            className="bg-[#07190c] border border-emerald-800/60 hover:border-emerald-500/80 rounded-2xl p-6 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60 group-hover:scale-110 transition-transform">
              <RefreshCw className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">Enable Circular Recycling</h3>
              <ArrowRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uncontaminated recyclables and e-waste components can be processed cleanly without expensive, energy-heavy secondary sorting.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={() => onNavigateToExplore?.()}
            className="bg-[#07190c] border border-emerald-800/60 hover:border-emerald-500/80 rounded-2xl p-6 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60 group-hover:scale-110 transition-transform">
              <HeartPulse className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">Protect Sanitation Workers</h3>
              <ArrowRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Isolating hazardous materials and sharp electronic waste safeguards municipal collection staff from toxic chemical exposure and injury.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

