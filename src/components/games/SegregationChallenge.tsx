import React, { useState, useEffect } from 'react';
import { Apple, Package, Recycle, Cpu, AlertTriangle, RotateCcw, Flame, Trophy, Timer, Zap, Check } from 'lucide-react';
import { wasteData, WasteItem, WasteCategory } from '../../data/wasteData';
import { updateProgressOnGameComplete } from '../../utils/userProgress';

interface SegregationChallengeProps {
  onClose: () => void;
  onExploreGuide: () => void;
}

const categoryBins: { category: WasteCategory; label: string; icon: React.ReactNode; style: string }[] = [
  { category: 'Wet', label: 'WET', icon: <Apple className="w-4 h-4" />, style: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
  { category: 'Dry', label: 'DRY', icon: <Package className="w-4 h-4" />, style: 'bg-blue-600 hover:bg-blue-700 text-white' },
  { category: 'Recyclable', label: 'RECYCLABLE', icon: <Recycle className="w-4 h-4" />, style: 'bg-teal-600 hover:bg-teal-700 text-white' },
  { category: 'E-Waste', label: 'E-WASTE', icon: <Cpu className="w-4 h-4" />, style: 'bg-amber-600 hover:bg-amber-700 text-white' },
  { category: 'Hazardous', label: 'HAZARDOUS', icon: <AlertTriangle className="w-4 h-4" />, style: 'bg-rose-600 hover:bg-rose-700 text-white' }
];

export const SegregationChallenge: React.FC<SegregationChallengeProps> = ({ onClose, onExploreGuide }) => {
  const GAME_DURATION = 30;

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'completed'>('idle');
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [itemsSortedCount, setItemsSortedCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [shuffledItems, setShuffledItems] = useState<WasteItem[]>([]);
  const [lastFeedback, setLastFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // Initialize deck
  const initGame = () => {
    const pool = [...wasteData].sort(() => Math.random() - 0.5);
    setShuffledItems(pool);
    setCurrentItemIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setItemsSortedCount(0);
    setCorrectCount(0);
    setTimeLeft(GAME_DURATION);
    setLastFeedback(null);
    setGameState('playing');
  };

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      finishGame();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const finishGame = () => {
    setGameState('completed');
    const accuracyPercentage = itemsSortedCount > 0 ? (correctCount / itemsSortedCount) * 100 : 0;
    updateProgressOnGameComplete(accuracyPercentage, maxStreak);
  };

  const handleClassify = (chosenCategory: WasteCategory) => {
    if (gameState !== 'playing' || shuffledItems.length === 0) return;

    const currentItem = shuffledItems[currentItemIndex];
    const isCorrect = currentItem.category === chosenCategory;

    setItemsSortedCount(prev => prev + 1);

    if (isCorrect) {
      const newStreak = streak + 1;
      const points = 10 + (newStreak > 1 ? (newStreak - 1) * 2 : 0);
      setScore(prev => prev + points);
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      setCorrectCount(prev => prev + 1);
      setLastFeedback({ isCorrect: true, text: `+${points} Pts! Correct` });
    } else {
      setStreak(0);
      setLastFeedback({
        isCorrect: false,
        text: `Incorrect! ${currentItem.name} is ${currentItem.category}`
      });
    }

    // Move to next item
    if (currentItemIndex + 1 < shuffledItems.length) {
      setCurrentItemIndex(prev => prev + 1);
    } else {
      // Re-shuffle if ran out of items within 30s
      const newPool = [...wasteData].sort(() => Math.random() - 0.5);
      setShuffledItems(newPool);
      setCurrentItemIndex(0);
    }
  };

  const currentItem = shuffledItems[currentItemIndex];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-w-2xl mx-auto my-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-6 text-white flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-300" />
            <h3 className="text-xl font-bold">Segregation Challenge</h3>
          </div>
          <p className="text-xs text-amber-100 mt-1">30-second rapid-fire waste classification!</p>
        </div>
        <button
          onClick={onClose}
          className="text-amber-100 hover:text-white text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          Exit Game
        </button>
      </div>

      <div className="p-6">
        {/* IDLE SCREEN */}
        {gameState === 'idle' && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Timer className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold text-slate-800 mb-2">30-Second Speed Run</h4>
            <p className="text-slate-600 max-w-md mx-auto mb-6 text-sm">
              Sort as many items as possible before the clock hits zero. Maintain streaks for score multipliers!
            </p>
            <button
              onClick={initGame}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-5 h-5" /> Start Timer & Play
            </button>
          </div>
        )}

        {/* PLAYING SCREEN */}
        {gameState === 'playing' && currentItem && (
          <div>
            {/* Top Stats Bar */}
            <div className="grid grid-cols-3 gap-4 mb-6 text-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5 text-amber-600" /> Time Left
                </span>
                <span className={`text-2xl font-extrabold ${timeLeft <= 5 ? 'text-red-600 animate-pulse' : 'text-slate-800'}`}>
                  {timeLeft}s
                </span>
              </div>
              <div className="flex flex-col items-center border-x border-slate-200">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Score</span>
                <span className="text-2xl font-extrabold text-amber-600">{score}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" /> Streak
                </span>
                <span className="text-2xl font-extrabold text-orange-600">{streak}</span>
              </div>
            </div>

            {/* Current Item Card */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl mb-6 text-center shadow-md relative overflow-hidden">
              <span className="text-xs font-medium text-amber-400 uppercase tracking-wider bg-amber-950/60 px-2.5 py-1 rounded-full inline-block mb-2">
                Item #{itemsSortedCount + 1}
              </span>
              <h4 className="text-2xl font-bold mb-1 capitalize">{currentItem.name}</h4>
              <p className="text-xs text-slate-300 italic">{currentItem.description}</p>

              {/* Feedback toast */}
              {lastFeedback && (
                <div className={`mt-3 text-xs font-bold py-1 px-3 rounded-lg inline-block transition-all ${
                  lastFeedback.isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                }`}>
                  {lastFeedback.text}
                </div>
              )}
            </div>

            {/* Category Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-4">
              {categoryBins.map(bin => (
                <button
                  key={bin.category}
                  onClick={() => handleClassify(bin.category)}
                  className={`${bin.style} p-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1.5 shadow transition-all active:scale-95 cursor-pointer`}
                >
                  {bin.icon}
                  <span>{bin.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* COMPLETED SCREEN */}
        {gameState === 'completed' && (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold text-slate-800 mb-1">Time's Up!</h4>
            <p className="text-slate-600 text-sm mb-6">Great speed and focus!</p>

            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 max-w-md mx-auto mb-6 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xs text-slate-500 font-medium">Final Score</p>
                <p className="text-xl font-bold text-amber-600">{score}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Accuracy</p>
                <p className="text-xl font-bold text-slate-800">
                  {itemsSortedCount > 0 ? `${Math.round((correctCount / itemsSortedCount) * 100)}%` : '0%'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Best Streak</p>
                <p className="text-xl font-bold text-orange-600">{maxStreak}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={initGame}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
              <button
                onClick={onExploreGuide}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" /> Review Disposal Guide
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

