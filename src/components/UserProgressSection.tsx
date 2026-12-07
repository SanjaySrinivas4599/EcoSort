import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, CheckCircle, Trophy, RotateCcw, Zap } from 'lucide-react';
import { getUserProgress, resetUserProgress, ALL_BADGES, UserBadge } from '../utils/userProgress';
import { AnimatedCounter } from './AnimatedCounter';

export const UserProgressSection: React.FC = () => {
  const [progress, setProgress] = useState(getUserProgress());

  const refreshStats = () => {
    setProgress(getUserProgress());
  };

  useEffect(() => {
    refreshStats();
    const interval = setInterval(refreshStats, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset your sorting streak and badges?')) {
      resetUserProgress();
      refreshStats();
    }
  };

  return (
    <section className="py-14 bg-gradient-to-b from-[#081c0e]/75 via-[#0c2a14]/65 to-[#06150a]/85 border-t border-emerald-900/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-emerald-900/60">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 border border-emerald-700/60">
              <Award className="w-4 h-4 text-emerald-400" /> Your Achievements
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Eco Progress & Badges
            </h2>
            <p className="mt-1 text-slate-300 text-sm">
              Track your local sorting practice, streaks, and unlocked civic badges.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Local Progress
          </button>
        </div>

        {progress.gamesCompleted === 0 && progress.itemsExplored === 0 && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-lime-700/40 bg-lime-950/30 px-5 py-4">
            <p className="text-sm text-slate-200">
              <span className="font-bold text-lime-300">Nothing here yet.</span> Play a quick game or search a few items to start earning badges.
            </p>
            <a href="#learn-and-play" className="inline-flex items-center justify-center gap-1.5 bg-lime-500 hover:bg-lime-400 text-[#06150a] text-sm font-bold px-4 py-2 rounded-xl transition-colors whitespace-nowrap">
              Play your first game →
            </a>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {/* Card 1: Games Completed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-[#0b2413]/90 border border-emerald-800/60 hover:border-emerald-500/70 rounded-2xl p-5 text-center shadow-lg transition-colors group"
          >
            <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-10 h-10 bg-emerald-950 text-emerald-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-emerald-700/60">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </motion.div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Games Completed</p>
            <p className="text-3xl font-extrabold text-white mt-1"><AnimatedCounter value={progress.gamesCompleted} /></p>
          </motion.div>

          {/* Card 2: Items Explored */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.12 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-[#0b2413]/90 border border-emerald-800/60 hover:border-amber-500/70 rounded-2xl p-5 text-center shadow-lg transition-colors group"
          >
            <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-10 h-10 bg-amber-950 text-amber-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-amber-700/60">
              <Flame className="w-5 h-5 text-amber-400" />
            </motion.div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Items Explored</p>
            <p className="text-3xl font-extrabold text-amber-400 mt-1"><AnimatedCounter value={progress.itemsExplored} /></p>
          </motion.div>

          {/* Card 3: Best Streak */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.19 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-[#0b2413]/90 border border-emerald-800/60 hover:border-yellow-500/70 rounded-2xl p-5 text-center shadow-lg transition-colors group"
          >
            <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-10 h-10 bg-yellow-950 text-yellow-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-yellow-700/60">
              <Trophy className="w-5 h-5 text-yellow-400" />
            </motion.div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Best Streak</p>
            <p className="text-3xl font-extrabold text-yellow-400 mt-1"><AnimatedCounter value={progress.bestStreak} /></p>
          </motion.div>

          {/* Card 4: Quiz High Score */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.26 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-[#0b2413]/90 border border-emerald-800/60 hover:border-blue-500/70 rounded-2xl p-5 text-center shadow-lg transition-colors group"
          >
            <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-10 h-10 bg-blue-950 text-blue-300 rounded-xl flex items-center justify-center mx-auto mb-2 border border-blue-700/60">
              <Zap className="w-5 h-5 text-blue-400" />
            </motion.div>
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Quiz High Score</p>
            <p className="text-3xl font-extrabold text-blue-400 mt-1"><AnimatedCounter value={progress.quizBestScore} suffix="%" /></p>
          </motion.div>
        </div>

        {/* Badges Section */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Earnable Badges ({progress.unlockedBadges.length}/{ALL_BADGES.length})</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {ALL_BADGES.map((badge: UserBadge, idx: number) => {
              const isUnlocked = progress.unlockedBadges.includes(badge.id);

              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  className={`rounded-2xl p-5 border transition-colors flex flex-col justify-between group ${
                    isUnlocked
                      ? 'bg-[#0b2413] border-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : 'bg-[#07190c]/80 border-emerald-900/60 text-slate-400 opacity-65 hover:opacity-90'
                  }`}
                >
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.25, rotate: isUnlocked ? [0, -10, 10, 0] : 0 }}
                      className="text-3xl mb-2 inline-block"
                    >
                      {badge.icon}
                    </motion.div>
                    <h4 className="font-bold text-base mb-1 text-white">{badge.name}</h4>
                    <p className="text-xs text-slate-300">{badge.description}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-emerald-900/60 text-right">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      isUnlocked ? 'bg-emerald-900 text-emerald-300 border border-emerald-700/60' : 'bg-emerald-950/60 text-slate-400'
                    }`}>
                      {isUnlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
