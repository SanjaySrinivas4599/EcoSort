import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { EcoSortLogo } from './EcoSortLogo';
import { goHome } from '../utils/navigation';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-emerald-900/50 bg-[#040e07] py-12 mt-auto text-slate-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-emerald-900/40">
          
          {/* Brand Info */}
          <div className="space-y-2 max-w-sm">
            <a href="#home" onClick={goHome} aria-label="EcoSort home" className="flex items-center gap-2.5 w-fit">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="w-8 h-8 rounded-xl bg-[#0c2613] text-emerald-400 flex items-center justify-center border border-emerald-700/60 shadow-[0_0_12px_rgba(74,222,128,0.2)]"
              >
                <EcoSortLogo className="w-5 h-5" />
              </motion.div>
              <span className="text-xl font-extrabold text-white tracking-tight">EcoSort</span>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed">
              Know your waste. Sort it right. Empowering citizens with accessible waste segregation guides for sustainable urban development.
            </p>
            <div className="pt-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-1.5">
                Project Team
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {['Pallavi CJ', 'Sanjay S', 'Salma H H'].map((member) => (
                  <motion.span
                    key={member}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className="px-2.5 py-1 rounded-lg bg-[#0b2413] border border-emerald-800/70 text-emerald-200 text-xs font-semibold shadow-xs"
                  >
                    {member}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap gap-8 text-xs font-semibold text-slate-300">
            <div>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-2">Navigation</span>
              <ul className="space-y-2">
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#home" onClick={goHome} className="hover:text-emerald-400 transition-colors inline-block">
                    Home
                  </motion.a>
                </li>
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#search" className="hover:text-emerald-400 transition-colors inline-block">
                    Search Checker
                  </motion.a>
                </li>
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#categories" className="hover:text-emerald-400 transition-colors inline-block">
                    Categories
                  </motion.a>
                </li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-2">Resources</span>
              <ul className="space-y-2">
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#learn-and-play" className="hover:text-emerald-400 transition-colors inline-block">
                    Learn / Games
                  </motion.a>
                </li>
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#sdg11" className="hover:text-emerald-400 transition-colors inline-block">
                    SDG 11 Alignment
                  </motion.a>
                </li>
                <li>
                  <motion.a whileHover={{ x: 3 }} href="#achievements" className="hover:text-emerald-400 transition-colors inline-block">
                    Progress & Badges
                  </motion.a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Metadata & Back to Top Badge */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>
            © {new Date().getFullYear()} EcoSort Civic Tech Prototype · Built by{' '}
            <span className="text-emerald-300 font-semibold">Pallavi CJ, Sanjay S &amp; Salma H H</span>.
          </p>
          
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-semibold text-[11px] inline-flex items-center gap-1">
              Aligned with UN SDG 11 <ArrowUpRight className="w-3 h-3" />
            </span>

            <motion.button
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="px-3 py-1 rounded-full bg-[#0b2413] hover:bg-[#0f321b] text-emerald-300 border border-emerald-700/60 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              Back to top <ChevronUp className="w-3.5 h-3.5 text-emerald-400" />
            </motion.button>
          </div>
        </div>

      </div>
    </footer>
  );
};
