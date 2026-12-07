import React from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, Trash2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How EcoSort Works
        </h2>
        <p className="text-slate-300 text-sm mt-1 font-medium">
          Three simple steps to verify proper waste segregation and disposal instructions.
        </p>
      </motion.div>

      {/* 3 Step Cards Grid with Connecting Pipeline */}
      <div className="relative">
        {/* Subtle connecting line for desktop */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 origin-left bg-gradient-to-r from-emerald-500/40 via-lime-400/60 to-teal-500/40 -translate-y-8 z-0 overflow-hidden"
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1/3 h-full bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 15px 30px -10px rgba(16, 185, 129, 0.2)" }}
            className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-2xl p-6 shadow-md relative transition-all group"
          >
            <span className="text-3xl font-extrabold text-emerald-400/40 block mb-3 font-mono">01</span>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-12 h-12 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 flex items-center justify-center mb-4 transition-transform shadow-xs"
            >
              <Search className="w-6 h-6 text-emerald-400" />
            </motion.div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">Search</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Find your waste item using the search bar, category filters, or instant suggestion chips.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 15px 30px -10px rgba(163, 230, 53, 0.2)" }}
            className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-2xl p-6 shadow-md relative transition-all group"
          >
            <span className="text-3xl font-extrabold text-lime-400/40 block mb-3 font-mono">02</span>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-12 h-12 rounded-xl bg-lime-950/80 text-lime-300 border border-lime-700/60 flex items-center justify-center mb-4 transition-transform shadow-xs"
            >
              <CheckCircle className="w-6 h-6 text-lime-400" />
            </motion.div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-lime-300 transition-colors">Identify</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              EcoSort determines its primary waste category, bin color, and environmental reasoning.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 15px 30px -10px rgba(20, 184, 166, 0.2)" }}
            className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-2xl p-6 shadow-md relative transition-all group"
          >
            <span className="text-3xl font-extrabold text-teal-400/40 block mb-3 font-mono">03</span>
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-12 h-12 rounded-xl bg-teal-950/80 text-teal-300 border border-teal-700/60 flex items-center justify-center mb-4 transition-transform shadow-xs"
            >
              <Trash2 className="w-6 h-6 text-teal-400" />
            </motion.div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-teal-300 transition-colors">Dispose</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Follow the step-by-step disposal instructions and DO / DON'T guidelines to prevent contamination.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
