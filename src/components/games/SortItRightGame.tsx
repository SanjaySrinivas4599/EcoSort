import React, { useState } from 'react';
import { Apple, Package, Recycle, Cpu, AlertTriangle, ArrowRight, RotateCcw, Check, Flame, Trophy } from 'lucide-react';
import { wasteData, WasteItem, WasteCategory, categoryLabel } from '../../data/wasteData';
import { updateProgressOnGameComplete } from '../../utils/userProgress';

interface SortItRightGameProps {
  onClose: () => void;
  onExploreGuide: () => void;
}

const categoriesList: { category: WasteCategory; label: string; icon: React.ReactNode; style: string }[] = [
  { category: 'Wet', label: 'WET', icon: <Apple className="w-4 h-4" />, style: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
  { category: 'Dry', label: 'DRY', icon: <Package className="w-4 h-4" />, style: 'bg-blue-600 hover:bg-blue-700 text-white' },
  { category: 'Recyclable', label: 'RECYCLABLE', icon: <Recycle className="w-4 h-4" />, style: 'bg-teal-600 hover:bg-teal-700 text-white' },
  { category: 'E-Waste', label: 'E-WASTE', icon: <Cpu className="w-4 h-4" />, style: 'bg-amber-600 hover:bg-amber-700 text-white' },
  { category: 'Hazardous', label: 'HAZARDOUS', icon: <AlertTriangle className="w-4 h-4" />, style: 'bg-red-600 hover:bg-red-700 text-white' },
];

export const SortItRightGame: React.FC<SortItRightGameProps> = ({ onClose, onExploreGuide }) => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'completed'>('start');
  const [questions, setQuestions] = useState<WasteItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string; categoryName: string } | null>(null);
  const [categoryStats, setCategoryStats] = useState<Record<string, { correct: number; total: number }>>({});

  // Shuffle 10 distinct questions from dataset on start
  const startNewGame = () => {
    const shuffled = [...wasteData].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setCategoryStats({});
    setGameState('playing');
  };

  const currentItem = questions[currentIndex];

  const handleSelectCategory = (selectedCat: WasteCategory) => {
    if (!currentItem || feedback) return;

    const isCorrect = selectedCat === currentItem.category;
    const newStreak = isCorrect ? streak + 1 : 0;
    const newBestStreak = Math.max(bestStreak, newStreak);
    const newScore = isCorrect ? score + 10 : score;

    setStreak(newStreak);
    setBestStreak(newBestStreak);
    setScore(newScore);

    // Track category stats
    setCategoryStats((prev) => {
      const cat = currentItem.category;
      const existing = prev[cat] || { correct: 0, total: 0 };
      return {
        ...prev,
        [cat]: {
          correct: existing.correct + (isCorrect ? 1 : 0),
          total: existing.total + 1,
        },
      };
    });

    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        message: `✓ Correct! ${currentItem.name} belongs to ${categoryLabel(currentItem.category)}.`,
        categoryName: currentItem.category,
      });
    } else {
      setFeedback({
        isCorrect: false,
        message: `Good try! ${currentItem.name} → ${categoryLabel(currentItem.category)}. ${currentItem.whyCategory}`,
        categoryName: currentItem.category,
      });
    }
  };

  const handleNext = () => {
    setFeedback(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed game
      const finalPct = Math.round((score / 100) * 100);
      const recyclablesCount = categoryStats['Recyclable']?.correct || 0;
      const ewasteCount = categoryStats['E-Waste']?.correct || 0;

      updateProgressOnGameComplete(finalPct, bestStreak, recyclablesCount, ewasteCount);
      setGameState('completed');
    }
  };

  const progressPercentage = Math.round(((currentIndex + 1) / 10) * 100);

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-md max-w-2xl mx-auto my-6 animate-in fade-in duration-200">
      
      {/* 1. Start Screen */}
      {gameState === 'start' && (
        <div className="text-center py-8 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-900 border border-brand-100 flex items-center justify-center mx-auto text-3xl shadow-xs">
            ♻️
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              Sort It Right
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
              Test your waste classification skills. Sort 10 everyday items into the correct municipal bins and earn your Eco Badges!
            </p>
          </div>
          <div className="pt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={startNewGame}
              className="px-6 py-3 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-2xl shadow-xs transition-all cursor-pointer flex items-center gap-2 active:scale-98"
            >
              <span>Start Game</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* 2. Gameplay Screen */}
      {gameState === 'playing' && currentItem && (
        <div className="space-y-6">
          {/* Top Bar: Progress & Score & Streak */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Question</span>
                <span className="text-sm font-extrabold text-slate-800">{currentIndex + 1} / 10</span>
              </div>
              <div className="h-6 w-[1px] bg-slate-200"></div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Score</span>
                <span className="text-sm font-extrabold text-emerald-700">{score} pts</span>
              </div>
            </div>

            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200/80 rounded-full text-amber-900 text-xs font-bold">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce" />
              <span>Streak: {streak}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-brand-800 h-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          {/* Current Waste Item Display */}
          <div className="text-center py-6 bg-gradient-to-b from-slate-50/90 to-white border border-slate-200/70 rounded-2xl p-6 shadow-2xs">
            <div className="text-5xl mb-3">{currentItem.icon}</div>
            <h4 className="text-2xl font-bold text-slate-900 mb-1">{currentItem.name}</h4>
            <span className="text-xs text-slate-500 font-medium">Where does this item belong?</span>
          </div>

          {/* Category Bins Selection Grid */}
          {!feedback ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {categoriesList.map((cat) => (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => handleSelectCategory(cat.category)}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl font-bold text-xs shadow-2xs transition-all cursor-pointer active:scale-95 ${cat.style}`}
                >
                  <div className="mb-1">{cat.icon}</div>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          ) : (
            /* Feedback Overlay Screen */
            <div
              className={`p-5 rounded-2xl border text-sm space-y-4 animate-in fade-in duration-200 ${
                feedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0 ${
                  feedback.isCorrect ? 'bg-emerald-600' : 'bg-amber-600'
                }`}>
                  {feedback.isCorrect ? <Check className="w-5 h-5 stroke-[2.5]" /> : '!'}
                </div>
                <div>
                  <h5 className="font-extrabold text-base mb-1">
                    {feedback.isCorrect ? '✓ Correct Sorting!' : 'Not Quite!'}
                  </h5>
                  <p className="text-xs sm:text-sm leading-relaxed">{feedback.message}</p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>{currentIndex < 9 ? 'Next Item' : 'See Results'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Completion Screen */}
      {gameState === 'completed' && (
        <div className="text-center py-6 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto text-3xl">
            <Trophy className="w-8 h-8 text-emerald-700" />
          </div>

          <div>
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">Game Complete!</span>
            <h3 className="text-3xl font-extrabold text-slate-900 mb-1">Great Job! 🌱</h3>
            <p className="text-slate-500 text-sm">Your final segregation score</p>
          </div>

          <div className="inline-block bg-slate-50 border border-slate-200 rounded-3xl px-8 py-4 shadow-2xs">
            <span className="text-4xl sm:text-5xl font-extrabold text-brand-900 block tracking-tight">
              {score} <span className="text-xl text-slate-400 font-normal">/ 100</span>
            </span>
            <span className="text-xs font-semibold text-slate-600 block mt-1">
              {score / 10} out of 10 items classified correctly
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-700 pt-2">
            <div className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
              🔥 Best Streak: <span className="font-bold text-amber-700">{bestStreak}</span>
            </div>
            <div className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
              🎯 Accuracy: <span className="font-bold text-emerald-700">{(score / 100) * 100}%</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startNewGame}
              className="px-5 py-2.5 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={onExploreGuide}
              className="px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-xl border border-emerald-200 transition-all cursor-pointer"
            >
              Explore Waste Guide
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
