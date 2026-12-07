import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Zap, HelpCircle, ArrowRight, Award } from 'lucide-react';
import { SortItRightGame } from './games/SortItRightGame';
import { WasteWiseQuiz } from './games/WasteWiseQuiz';
import { SegregationChallenge } from './games/SegregationChallenge';

interface LearnByPlayingProps {
  onExploreGuide: () => void;
}

export const LearnByPlaying: React.FC<LearnByPlayingProps> = ({ onExploreGuide }) => {
  const [activeGame, setActiveGame] = useState<'sort' | 'quiz' | 'challenge' | null>(null);

  const handleCloseGame = () => {
    setActiveGame(null);
  };

  const handleExploreGuideClick = () => {
    setActiveGame(null);
    onExploreGuide();
  };

  return (
    <section id="learn-and-play" className="py-16 bg-gradient-to-b from-[#081c0e]/75 via-[#0c2a14]/65 to-[#081c0e]/75 border-y border-emerald-900/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 border border-emerald-700/60">
            <Gamepad2 className="w-4 h-4 text-emerald-400" /> Interactive Civic Tech
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Learn by Playing
          </h2>
          <p className="mt-3 text-lg text-slate-300">
            Test your waste-sorting skills and learn practical segregation rules as you go.
          </p>
        </motion.div>

        {/* Active Game Modal / Container */}
        {activeGame === 'sort' && (
          <div className="mb-12">
            <SortItRightGame onClose={handleCloseGame} onExploreGuide={handleExploreGuideClick} />
          </div>
        )}

        {activeGame === 'quiz' && (
          <div className="mb-12">
            <WasteWiseQuiz onClose={handleCloseGame} onExploreGuide={handleExploreGuideClick} />
          </div>
        )}

        {activeGame === 'challenge' && (
          <div className="mb-12">
            <SegregationChallenge onClose={handleCloseGame} onExploreGuide={handleExploreGuideClick} />
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: SORT IT RIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-[#0b2413]/95 rounded-2xl border border-emerald-800/60 p-6 shadow-lg hover:shadow-xl hover:border-emerald-500/80 transition-all flex flex-col justify-between group"
          >
            <div>
              <motion.div
                whileHover={{ rotate: 12, scale: 1.15 }}
                className="w-12 h-12 rounded-xl bg-emerald-950 text-emerald-300 border border-emerald-700/60 flex items-center justify-center mb-5 transition-transform"
              >
                <Gamepad2 className="w-6 h-6 text-emerald-400" />
              </motion.div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-emerald-300 bg-emerald-950 px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-emerald-800/80">
                  Practice Mode
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">SORT IT RIGHT</h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                Can you put each item in the right category? Test your knowledge on 10 realistic waste items.
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveGame('sort')}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              Play Sort It Right <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Card 2: WASTEWISE QUIZ */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-[#0b2413]/95 rounded-2xl border border-emerald-800/60 p-6 shadow-lg hover:shadow-xl hover:border-emerald-500/80 transition-all flex flex-col justify-between group"
          >
            <div>
              <motion.div
                whileHover={{ rotate: 12, scale: 1.15 }}
                className="w-12 h-12 rounded-xl bg-blue-950 text-blue-300 border border-blue-700/60 flex items-center justify-center mb-5 transition-transform"
              >
                <HelpCircle className="w-6 h-6 text-blue-400" />
              </motion.div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-blue-300 bg-blue-950 px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-blue-800/80">
                  Trivia & Rules
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">WASTEWISE QUIZ</h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                10 quick questions on wasteStreams, recycling guidelines, electronic waste safety, and SDG 11.
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveGame('quiz')}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              Take the Quiz <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Card 3: SEGREGATION CHALLENGE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-[#0b2413]/95 rounded-2xl border border-emerald-800/60 p-6 shadow-lg hover:shadow-xl hover:border-emerald-500/80 transition-all flex flex-col justify-between group"
          >
            <div>
              <motion.div
                whileHover={{ rotate: 12, scale: 1.15 }}
                className="w-12 h-12 rounded-xl bg-amber-950 text-amber-300 border border-amber-700/60 flex items-center justify-center mb-5 transition-transform"
              >
                <Zap className="w-6 h-6 text-amber-400" />
              </motion.div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-amber-300 bg-amber-950 px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-amber-800/80">
                  Timed Speed Run
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">SEGREGATION CHALLENGE</h3>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                30-second rapid-fire waste classification. How many items can you sort accurately before time runs out?
              </p>
            </div>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveGame('challenge')}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              Start 30s Challenge <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Civic Tech Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 p-4 bg-[#07190c] rounded-xl border border-emerald-800/50 text-center"
        >
          <p className="text-xs text-slate-300 flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Interactive learning stats & badges are saved locally to your device browser. No sign-up required.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
