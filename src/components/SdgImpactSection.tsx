import React from 'react';
import { motion } from 'framer-motion';
import { Home, Recycle, Sparkles, Building2, ArrowRight, ArrowDown, Globe, CheckCircle2 } from 'lucide-react';

interface SdgImpactSectionProps {
  onNavigateToExplore?: () => void;
}

export const SdgImpactSection: React.FC<SdgImpactSectionProps> = ({ onNavigateToExplore }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
      <div className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-3xl p-8 sm:p-10 shadow-lg relative overflow-hidden">
        
        {/* Header with UN SDG 11 Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 text-xs font-semibold mb-3">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Aligned with UN SDG 11</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Small actions. Smarter cities.
            </h2>
          </div>
          <p className="text-slate-300 text-sm max-w-md leading-relaxed">
            Sustainable Cities & Communities begin at the household level. Source segregation transforms municipal management and reduces civic environmental burdens.
          </p>
        </div>

        {/* 4-Step Visual Flowchart */}
        <div className="mb-10 p-6 bg-[#07190c] rounded-2xl border border-emerald-800/50">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-6 text-center sm:text-left">
            Impact Flow Pipeline
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            
            {/* Step 1: HOUSEHOLD */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: 0.05 }}
              whileHover={{ y: -3 }}
              className="bg-[#0b2413] border border-emerald-800/60 rounded-2xl p-4 text-center shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mx-auto mb-2.5 border border-emerald-700/60">
                <Home className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-xs font-bold text-white tracking-wider block">HOUSEHOLD</span>
              <span className="text-[11px] text-slate-300 block mt-0.5">Source Generation</span>
            </motion.div>

            {/* Arrow 1 */}
            <div className="hidden md:flex justify-center text-emerald-400/80 animate-pipeline-arrow">
              <ArrowRight className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex md:hidden justify-center text-emerald-400/80 animate-bounce">
              <ArrowDown className="w-5 h-5 stroke-[1.5]" />
            </div>

            {/* Step 2: CORRECT SEGREGATION */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: 0.12 }}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigateToExplore?.()}
              className="bg-[#0b2413] border border-teal-600/80 hover:border-teal-400 rounded-2xl p-4 text-center shadow-sm cursor-pointer transition-all group relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-300 flex items-center justify-center mx-auto mb-2.5 border border-teal-700/60 group-hover:scale-110 transition-transform">
                <Recycle className="w-5 h-5 text-teal-400" />
              </div>
              <span className="text-xs font-bold text-white tracking-wider block group-hover:text-teal-300 transition-colors">
                CORRECT SEGREGATION
              </span>
              <span className="text-[11px] text-teal-400 font-semibold inline-flex items-center gap-1 mt-0.5 group-hover:translate-x-0.5 transition-transform">
                Explore Waste <ArrowRight className="w-3 h-3" />
              </span>
            </motion.div>

            {/* Arrow 2 */}
            <div className="hidden md:flex justify-center text-emerald-400/80 animate-pipeline-arrow" style={{ animationDelay: '0.4s' }}>
              <ArrowRight className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex md:hidden justify-center text-emerald-400/80 animate-bounce">
              <ArrowDown className="w-5 h-5 stroke-[1.5]" />
            </div>

            {/* Step 3: BETTER WASTE PROCESSING */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: 0.19 }}
              whileHover={{ y: -3 }}
              className="bg-[#0b2413] border border-emerald-800/60 rounded-2xl p-4 text-center shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-300 flex items-center justify-center mx-auto mb-2.5 border border-blue-700/60">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-xs font-bold text-white tracking-wider block">BETTER WASTE PROCESSING</span>
              <span className="text-[11px] text-slate-300 block mt-0.5">Stream Recovery</span>
            </motion.div>

            {/* Arrow 3 */}
            <div className="hidden md:flex justify-center text-emerald-400/80 animate-pipeline-arrow" style={{ animationDelay: '0.8s' }}>
              <ArrowRight className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex md:hidden justify-center text-emerald-400/80 animate-bounce">
              <ArrowDown className="w-5 h-5 stroke-[1.5]" />
            </div>

            {/* Step 4: CLEANER COMMUNITIES */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: 0.26 }}
              whileHover={{ y: -3 }}
              className="bg-[#0b2413] border border-emerald-500/80 rounded-2xl p-4 text-center shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-900 text-emerald-200 flex items-center justify-center mx-auto mb-2.5 border border-emerald-600">
                <Building2 className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="text-xs font-bold text-white tracking-wider block">CLEANER COMMUNITIES</span>
              <span className="text-[11px] text-emerald-400 font-semibold block mt-0.5">SDG 11 Goal</span>
            </motion.div>

          </div>
        </div>

        {/* 4 Core Pillars of Impact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <motion.div whileHover={{ y: -3 }} className="flex items-start gap-3 p-4 rounded-2xl bg-[#07190c] border border-emerald-800/50 hover:border-emerald-600/70 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white mb-1">Improve Material Recovery</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Helps municipal facilities extract reusable resources cleanly from dry waste streams.
              </p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} className="flex items-start gap-3 p-4 rounded-2xl bg-[#07190c] border border-emerald-800/50 hover:border-emerald-600/70 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white mb-1">Reduce Contamination</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Prevents wet food waste from spoiling recyclable paper, glass, and plastic materials.
              </p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} className="flex items-start gap-3 p-4 rounded-2xl bg-[#07190c] border border-emerald-800/50 hover:border-emerald-600/70 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white mb-1">Cleaner Waste Handling</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Supports safer, more dignified working conditions for sanitation collection staff.
              </p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -3 }} className="flex items-start gap-3 p-4 rounded-2xl bg-[#07190c] border border-emerald-800/50 hover:border-emerald-600/70 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-white mb-1">Responsible Disposal</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Encourages citizen mindfulness regarding household consumption and waste habits.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
