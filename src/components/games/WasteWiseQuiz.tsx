import React, { useState } from 'react';
import { HelpCircle, ArrowRight, RotateCcw, Check, X, Award } from 'lucide-react';
import { quizQuestions, QuizQuestion } from '../../data/quizData';
import { updateProgressOnQuizComplete } from '../../utils/userProgress';

interface WasteWiseQuizProps {
  onClose: () => void;
  onExploreGuide: () => void;
}

export const WasteWiseQuiz: React.FC<WasteWiseQuizProps> = ({ onClose, onExploreGuide }) => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'completed'>('start');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setGameState('playing');
  };

  const currentQ = questions[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQ) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      updateProgressOnQuizComplete(score);
      setGameState('completed');
    }
  };

  const getLevelAssessment = (finalScore: number) => {
    if (finalScore >= 9) return { level: 'Segregation Pro', badge: '🏆', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (finalScore >= 7) return { level: 'Waste Wise', badge: '🌱', color: 'text-teal-700 bg-teal-50 border-teal-200' };
    if (finalScore >= 4) return { level: 'Eco Learner', badge: '📚', color: 'text-blue-700 bg-blue-50 border-blue-200' };
    return { level: 'Getting Started', badge: '🐣', color: 'text-slate-700 bg-slate-100 border-slate-200' };
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-md max-w-2xl mx-auto my-6 animate-in fade-in duration-200">
      
      {/* 1. Start Screen */}
      {gameState === 'start' && (
        <div className="text-center py-8 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-800 border border-teal-100 flex items-center justify-center mx-auto text-3xl shadow-xs">
            <HelpCircle className="w-8 h-8 text-teal-600" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              WasteWise Quiz
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
              Think you know waste? Challenge yourself with 10 quick multiple-choice questions on municipal segregation, e-waste, and recycling.
            </p>
          </div>
          <div className="pt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={startQuiz}
              className="px-6 py-3 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-2xl shadow-xs transition-all cursor-pointer flex items-center gap-2 active:scale-98"
            >
              <span>Take Quiz</span>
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

      {/* 2. Playing Screen */}
      {gameState === 'playing' && currentQ && (
        <div className="space-y-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Question {currentIndex + 1} / 10
            </span>
            <span className="text-xs font-extrabold text-brand-900 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              Score: {score}
            </span>
          </div>

          {/* Question Prompt */}
          <div className="bg-slate-50/70 border border-slate-200/80 p-5 sm:p-6 rounded-2xl">
            <h4 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {currentQ.question}
            </h4>
          </div>

          {/* Options Grid */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOpt = idx === currentQ.correctIndex;
              let optionStyle = 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200';

              if (selectedOption !== null) {
                if (isCorrectOpt) {
                  optionStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                } else if (isSelected) {
                  optionStyle = 'bg-rose-500 text-white border-rose-600 font-bold';
                } else {
                  optionStyle = 'bg-slate-50 text-slate-400 border-slate-200 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={selectedOption !== null}
                  className={`w-full text-left p-4 rounded-2xl border text-sm transition-all cursor-pointer flex items-center justify-between ${optionStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-bold text-xs">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {selectedOption !== null && isCorrectOpt && <Check className="w-5 h-5 stroke-[2.5]" />}
                  {selectedOption !== null && isSelected && !isCorrectOpt && <X className="w-5 h-5 stroke-[2.5]" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Overlay */}
          {selectedOption !== null && (
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200/90 text-slate-800 text-xs sm:text-sm space-y-3 animate-in fade-in duration-150">
              <div className="flex items-start gap-2">
                <span className="font-extrabold text-slate-900">
                  {selectedOption === currentQ.correctIndex ? '✓ Correct answer!' : 'Good try!'}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">{currentQ.explanation}</p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="px-5 py-2.5 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>{currentIndex < 9 ? 'Next Question' : 'See Quiz Results'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Completed Screen */}
      {gameState === 'completed' && (
        <div className="text-center py-6 space-y-6">
          <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center mx-auto text-3xl">
            <Award className="w-8 h-8 text-teal-700" />
          </div>

          <div>
            <span className="text-xs font-bold text-teal-800 uppercase tracking-wider block mb-1">Quiz Completed</span>
            <h3 className="text-3xl font-extrabold text-slate-900 mb-1">Your WasteWise Score</h3>
            <p className="text-slate-500 text-sm">You&apos;re becoming a better waste sorter!</p>
          </div>

          <div className="inline-block bg-slate-50 border border-slate-200 rounded-3xl px-8 py-4 shadow-2xs">
            <span className="text-4xl sm:text-5xl font-extrabold text-brand-900 block tracking-tight">
              {score} <span className="text-xl text-slate-400 font-normal">/ 10</span>
            </span>
          </div>

          {/* Level Badge */}
          {(() => {
            const evalRes = getLevelAssessment(score);
            return (
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl border text-sm font-bold mx-auto ${evalRes.color}`}>
                <span className="text-xl">{evalRes.badge}</span>
                <span>Level: {evalRes.level}</span>
              </div>
            );
          })()}

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startQuiz}
              className="px-5 py-2.5 bg-brand-900 hover:bg-brand-950 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
            <button
              type="button"
              onClick={onExploreGuide}
              className="px-5 py-2.5 bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold rounded-xl border border-teal-200 transition-all cursor-pointer"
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

