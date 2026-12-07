import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { wasteData, WasteItem, WasteCategory } from '../data/wasteData';

interface DailyChallengeProps {
  onSelectItem: (item: WasteItem) => void;
}

export const DailyChallenge: React.FC<DailyChallengeProps> = ({ onSelectItem }) => {
  const [dailyItems, setDailyItems] = useState<WasteItem[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<string, WasteCategory>>({});
  const [submitted, setSubmitted] = useState(false);
  const [todayDateStr, setTodayDateStr] = useState('');

  useEffect(() => {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    setTodayDateStr(today.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }));

    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = (hash << 5) - hash + dateStr.charCodeAt(i);
      hash |= 0;
    }

    const positiveHash = Math.abs(hash);
    const selected: WasteItem[] = [];
    const copy = [...wasteData];

    for (let i = 0; i < 5; i++) {
      const index = (positiveHash + i * 37) % copy.length;
      selected.push(copy[index]);
    }

    setDailyItems(selected);

    const savedDaily = localStorage.getItem(`ecosort_daily_${dateStr}`);
    if (savedDaily) {
      try {
        const parsed = JSON.parse(savedDaily);
        setUserAnswers(parsed.answers || {});
        setSubmitted(true);
      } catch (e) {
        // ignore
      }
    }
  }, []);

  const handleSelectCategory = (itemId: string, category: WasteCategory) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [itemId]: category }));
  };

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < dailyItems.length) return;
    setSubmitted(true);
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem(`ecosort_daily_${today}`, JSON.stringify({ answers: userAnswers, completed: true }));
  };

  const categories: WasteCategory[] = ['Wet', 'Dry', 'Recyclable', 'E-Waste', 'Hazardous'];

  const score = dailyItems.reduce((acc, item) => {
    return userAnswers[item.id] === item.category ? acc + 1 : acc;
  }, 0);

  return (
    <section className="py-12 bg-gradient-to-b from-[#081c0e]/75 via-[#0c2a14]/65 to-[#081c0e]/75 border-t border-emerald-900/50 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0b2413]/95 border border-emerald-800/60 text-white rounded-3xl p-6 sm:p-8 shadow-xl overflow-hidden relative">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-64 h-64 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-emerald-900/60 pb-6">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Calendar className="w-4 h-4" /> Today's Eco Challenge
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">{todayDateStr}</h3>
              <p className="text-slate-300 text-sm mt-1">
                Can you classify all 5 daily items correctly?
              </p>
            </div>
            {submitted && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="bg-emerald-950/80 border border-emerald-600 text-emerald-300 px-4 py-2 rounded-xl text-center"
              >
                <span className="text-xs uppercase tracking-wider font-semibold block text-emerald-400">Today's Result</span>
                <span className="text-xl font-bold text-white">{score} / {dailyItems.length} Correct</span>
              </motion.div>
            )}
          </div>

          {/* Items List */}
          <div className="space-y-4 mb-8">
            {dailyItems.map((item, idx) => {
              const isCorrect = userAnswers[item.id] === item.category;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ delay: idx * 0.06, duration: 0.3 }}
                  className="bg-[#07190c] border border-emerald-800/60 hover:border-emerald-700/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700/60">
                        #{idx + 1}
                      </span>
                      <h4 className="font-bold text-white text-base capitalize">{item.name}</h4>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-1">{item.description}</p>
                  </div>

                  {/* Category Selection Pills */}
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {categories.map(cat => {
                      const isSelected = userAnswers[item.id] === cat;
                      let btnClass = "text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ";

                      if (submitted) {
                        if (item.category === cat) {
                          btnClass += "bg-emerald-600 border-emerald-400 text-white font-bold";
                        } else if (isSelected && !isCorrect) {
                          btnClass += "bg-red-700 border-red-500 text-white line-through";
                        } else {
                          btnClass += "bg-[#0b2413] border-emerald-900/60 text-slate-400 opacity-50";
                        }
                      } else {
                        if (isSelected) {
                          btnClass += "bg-emerald-500 border-emerald-400 text-slate-950 font-bold shadow-md";
                        } else {
                          btnClass += "bg-[#0b2413] border-emerald-800/60 text-slate-200 hover:bg-[#0f321b]";
                        }
                      }

                      return (
                        <motion.button
                          key={cat}
                          whileHover={submitted ? undefined : { scale: 1.05 }}
                          whileTap={submitted ? undefined : { scale: 0.94 }}
                          disabled={submitted}
                          onClick={() => handleSelectCategory(item.id, cat)}
                          className={btnClass}
                        >
                          {cat}
                        </motion.button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <button
                      onClick={() => onSelectItem(item)}
                      className="text-xs text-emerald-300 hover:text-emerald-200 flex items-center gap-1 font-semibold underline underline-offset-2 cursor-pointer"
                    >
                      Disposal Guide <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Action Bar */}
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(userAnswers).length < dailyItems.length}
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                Object.keys(userAnswers).length === dailyItems.length
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg cursor-pointer'
                  : 'bg-emerald-950/60 text-slate-500 border border-emerald-900/40 cursor-not-allowed'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              {Object.keys(userAnswers).length < dailyItems.length
                ? `Select categories for all items (${Object.keys(userAnswers).length}/${dailyItems.length})`
                : 'Submit Daily Challenge'}
            </button>
          ) : (
            <div className="text-center text-xs text-slate-300 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Challenge completed for today! Come back tomorrow for 5 new items.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
