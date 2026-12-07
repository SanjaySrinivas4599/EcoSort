import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Apple, Package, Recycle, Cpu, AlertTriangle, Check, X, Search, Info, MapPin, Sparkles, HelpCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { WasteItem, WasteCategory, categoryLabel } from '../data/wasteData';

interface ResultAreaProps {
  searchTerm: string;
  selectedItem?: WasteItem;
  searchResults: WasteItem[];
  didYouMean?: WasteItem;
  isAmbiguous?: boolean;
  ambiguousMessage?: string;
  onSelectSuggestion: (item: WasteItem) => void;
  onClearSearch: () => void;
}

// Category Configuration with specified colors & Lucide icons
const categoryTheme: Record<WasteCategory, {
  label: string;
  icon: React.ReactNode;
  badgeStyle: string;
  cardBorder: string;
  heroBg: string;
  stepNumberBg: string;
}> = {
  Wet: {
    label: 'WET WASTE',
    icon: <Apple className="w-5 h-5 text-emerald-400" />,
    badgeStyle: 'bg-emerald-950/80 text-emerald-200 border-emerald-700/80',
    cardBorder: 'border-emerald-800/70',
    heroBg: 'bg-emerald-950/60',
    stepNumberBg: 'bg-emerald-600 text-white'
  },
  Dry: {
    label: 'DRY WASTE',
    icon: <Package className="w-5 h-5 text-blue-400" />,
    badgeStyle: 'bg-blue-950/80 text-blue-200 border-blue-700/80',
    cardBorder: 'border-blue-800/70',
    heroBg: 'bg-blue-950/60',
    stepNumberBg: 'bg-blue-600 text-white'
  },
  Recyclable: {
    label: 'RECYCLABLE',
    icon: <Recycle className="w-5 h-5 text-teal-400" />,
    badgeStyle: 'bg-teal-950/80 text-teal-200 border-teal-700/80',
    cardBorder: 'border-teal-800/70',
    heroBg: 'bg-teal-950/60',
    stepNumberBg: 'bg-teal-600 text-white'
  },
  'E-Waste': {
    label: 'E-WASTE',
    icon: <Cpu className="w-5 h-5 text-amber-400" />,
    badgeStyle: 'bg-amber-950/80 text-amber-200 border-amber-700/80',
    cardBorder: 'border-amber-800/70',
    heroBg: 'bg-amber-950/60',
    stepNumberBg: 'bg-amber-600 text-white'
  },
  Hazardous: {
    label: 'HAZARDOUS',
    icon: <AlertTriangle className="w-5 h-5 text-red-400" />,
    badgeStyle: 'bg-red-950/80 text-red-200 border-red-700/80',
    cardBorder: 'border-red-800/70',
    heroBg: 'bg-red-950/60',
    stepNumberBg: 'bg-red-600 text-white'
  }
};

export const ResultArea: React.FC<ResultAreaProps> = ({
  searchTerm,
  selectedItem,
  searchResults,
  didYouMean,
  isAmbiguous,
  ambiguousMessage,
  onSelectSuggestion,
  onClearSearch,
}) => {
  const [isWhyOpen, setIsWhyOpen] = useState(true);

  // 1. Initial State: No search entered
  if (!searchTerm.trim() && !selectedItem) {
    return (
      <section className="max-w-2xl mx-auto px-4 mb-14 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-2xl p-8 sm:p-10 shadow-lg text-center"
        >
          <div className="space-y-3 py-6">
            <motion.div
              animate={{ scale: [1, 1.07, 1], rotate: [0, 4, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-950/80 text-emerald-400 mb-2 border border-emerald-800/80"
            >
              <Search className="w-7 h-7 stroke-[1.5]" />
            </motion.div>
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Search for a waste item to see its disposal guide.
            </h3>
            <p className="text-slate-300 text-sm max-w-sm mx-auto">
              Select a popular item or type an item like &ldquo;plastic bottle&rdquo;, &ldquo;battery&rdquo; or &ldquo;banana peel&rdquo;.
            </p>
          </div>
        </motion.div>
      </section>
    );
  }

  // Active item selection
  const itemToDisplay = selectedItem || (searchResults.length > 0 ? searchResults[0] : null);

  // 2. Disambiguation / Multiple Matches State
  if (isAmbiguous && searchResults.length > 1 && !selectedItem) {
    return (
      <section className="max-w-3xl mx-auto px-4 mb-14 relative z-10">
        <div className="bg-[#0b2413]/90 backdrop-blur-xl border border-amber-700/60 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex items-center gap-3 border-b border-emerald-900/60 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-950/80 text-amber-400 flex items-center justify-center border border-amber-700/60">
              <HelpCircle className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">Ambiguous Search Term</span>
              <h3 className="text-xl font-bold text-white">
                {ambiguousMessage || `Which type of ${searchTerm} do you have?`}
              </h3>
            </div>
          </div>

          <p className="text-slate-300 text-sm">
            Multiple items match &ldquo;<span className="font-semibold text-white">{searchTerm}</span>&rdquo;. Please select the exact material or type below:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {searchResults.slice(0, 6).map((matchItem) => {
              const theme = categoryTheme[matchItem.category];
              return (
                <button
                  key={matchItem.id}
                  type="button"
                  onClick={() => onSelectSuggestion(matchItem)}
                  className={`flex items-center justify-between p-4 rounded-2xl border ${theme.cardBorder} bg-[#07190c] hover:bg-[#0e2a16] shadow-sm transition-all text-left cursor-pointer group`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{matchItem.icon}</span>
                    <div>
                      <span className="font-bold text-sm text-white block group-hover:text-emerald-300 transition-colors">
                        {matchItem.name}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${matchItem.badgeBg} ${matchItem.badgeText}`}>
                        {matchItem.category} · {matchItem.subcategory}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 transition-colors" />
                </button>
              );
            })}
          </div>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={onClearSearch}
              className="text-xs font-semibold text-slate-400 hover:text-white underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        </div>
      </section>
    );
  }

  // 3. Empty State: No match found
  if (!itemToDisplay) {
    return (
      <section className="max-w-2xl mx-auto px-4 mb-14 relative z-10">
        <div className="bg-[#0b2413]/90 backdrop-blur-xl border border-emerald-800/60 rounded-2xl p-8 sm:p-10 shadow-lg text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-950/80 text-amber-400 mb-2 border border-amber-700/60">
            <Info className="w-7 h-7 stroke-[1.5]" />
          </div>
          <h3 className="text-xl font-bold text-white">
            Couldn&apos;t find &ldquo;{searchTerm}&rdquo;
          </h3>

          {didYouMean ? (
            <div className="p-4 bg-emerald-950/80 border border-emerald-700 rounded-2xl max-w-md mx-auto my-3 text-slate-200 text-sm">
              <span className="font-semibold block mb-2 flex items-center justify-center gap-1.5 text-emerald-300">
                <Sparkles className="w-4 h-4 text-emerald-400" /> Did you mean?
              </span>
              <button
                type="button"
                onClick={() => onSelectSuggestion(didYouMean)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
              >
                <span>{didYouMean.icon}</span>
                <span>{didYouMean.name}</span>
                <span className="text-xs font-medium opacity-80">({didYouMean.category})</span>
              </button>
            </div>
          ) : (
            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
              Try searching for: <span className="font-semibold text-white">plastic bottle, banana peel, battery, paper, glass or charger</span>.
            </p>
          )}

          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={onClearSearch}
              className="px-4 py-2 bg-emerald-900/80 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl border border-emerald-700 transition-all cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        </div>
      </section>
    );
  }

  const theme = categoryTheme[itemToDisplay.category];

  return (
    <section className="max-w-3xl mx-auto px-4 mb-14 relative z-10">
      {/* Main Result Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={itemToDisplay.id}
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.985 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className={`bg-[#0b2413]/95 border ${theme.cardBorder} rounded-3xl p-6 sm:p-8 shadow-[0_0_35px_rgba(16,185,129,0.15)] relative overflow-hidden`}
        >
        
        {/* Category & Subcategory Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold tracking-wider ${theme.badgeStyle}`}>
              {theme.icon}
              <span>{theme.label}</span>
              <span className="text-[10px] opacity-75 font-medium ml-1">({itemToDisplay.binColor})</span>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-emerald-950/80 text-emerald-200 border border-emerald-800/80">
              Subcategory: {itemToDisplay.subcategory}
            </span>
          </div>

          <button
            type="button"
            onClick={onClearSearch}
            className="text-xs font-medium text-slate-400 hover:text-white underline cursor-pointer"
          >
            Clear / Search another
          </button>
        </div>

        {/* Item Name & Icon */}
        <div className="flex items-center gap-4 mb-4">
          <motion.div
            initial={{ scale: 0.6, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            whileHover={{ scale: 1.1, rotate: 6 }}
            className={`w-14 h-14 rounded-2xl ${theme.heroBg} flex items-center justify-center text-3xl border border-emerald-800/60 shadow-md`}
          >
            {itemToDisplay.icon}
          </motion.div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {itemToDisplay.name}
            </h2>
            <p className="text-xs text-slate-300 font-medium mt-0.5">
              Primary Stream: <span className="font-semibold text-emerald-300">{categoryLabel(itemToDisplay.category)}</span> · <span className="text-slate-300">{itemToDisplay.binColor}</span>
            </p>
          </div>
        </div>

        {/* Short Explanation */}
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-4 bg-[#07190c] p-4 rounded-2xl border border-emerald-800/50">
          {itemToDisplay.description}
        </p>

        {/* WHY THIS CATEGORY? Expandable Accordion */}
        {itemToDisplay.whyCategory && (
          <div className="mb-6 bg-emerald-950/70 border border-emerald-700/80 rounded-2xl overflow-hidden transition-all">
            <button
              onClick={() => setIsWhyOpen(!isWhyOpen)}
              className="w-full p-4 flex items-center justify-between text-left font-bold text-xs uppercase tracking-wider text-emerald-200 hover:bg-emerald-900/50 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-400" /> Why this category?
              </span>
              <span className="text-emerald-400 text-xs font-semibold inline-flex items-center gap-1">
                <span>{isWhyOpen ? 'Hide' : 'Explain'}</span>
                <motion.span animate={{ rotate: isWhyOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isWhyOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 text-xs sm:text-sm text-slate-200 leading-relaxed border-t border-emerald-800/60 pt-3 bg-[#07190c]/80">
                    {itemToDisplay.whyCategory}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Disposal Steps */}
        <div className="mb-8">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
            Disposal Instructions
          </h4>
          <div className="space-y-2.5">
            {itemToDisplay.instructions.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + idx * 0.06, duration: 0.25 }}
                whileHover={{ x: 4 }}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#07190c] border border-emerald-800/50 text-slate-200 text-sm leading-relaxed transition-colors hover:border-emerald-700/80"
              >
                <span className={`flex-shrink-0 w-6 h-6 rounded-full ${theme.stepNumberBg} font-bold text-xs flex items-center justify-center`}>
                  {idx + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* WHAT TO DO & AVOID Guidance Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* WHAT TO DO */}
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-emerald-950/70 border border-emerald-700/70 rounded-2xl p-4 transition-colors"
          >
            <h5 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
              WHAT TO DO
            </h5>
            <ul className="space-y-2 text-xs text-slate-200 font-medium">
              {itemToDisplay.instructions.map((inst, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{inst}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* AVOID */}
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-rose-950/70 border border-rose-800/70 rounded-2xl p-4 transition-colors"
          >
            <h5 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <X className="w-4 h-4 text-rose-400 stroke-[2.5]" />
              AVOID
            </h5>
            <ul className="space-y-2 text-xs text-slate-200 font-medium">
              {itemToDisplay.dont.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Local Guidance Disclaimer */}
        <div className="pt-4 border-t border-emerald-900/60 flex items-center gap-2 text-xs text-slate-400 font-medium">
          <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span>Disposal systems can vary by municipality. Follow your local waste collection and authorized disposal guidance.</span>
        </div>

        </motion.div>
      </AnimatePresence>

      {/* Alternative Matches Bar */}
      {searchResults.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 bg-[#07190c] border border-emerald-800/60 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <span className="text-xs font-semibold text-slate-300">
            Other matching items for &ldquo;{searchTerm}&rdquo;:
          </span>
          <div className="flex flex-wrap gap-2">
            {searchResults.slice(1, 5).map((other) => (
              <motion.button
                key={other.id}
                type="button"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectSuggestion(other)}
                className="px-3 py-1 bg-emerald-950 hover:bg-emerald-900 text-slate-200 text-xs font-semibold rounded-lg border border-emerald-700/60 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>{other.icon}</span>
                <span>{other.name}</span>
                <span className="text-[10px] text-slate-400">({other.category})</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
};
