import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight, History, ScanLine } from 'lucide-react';
import { WasteItem, categoryLabel } from '../data/wasteData';
import { searchWasteItems, CategoryFilterType } from '../utils/searchEngine';

interface SearchSectionProps {
  searchTerm: string;
  selectedCategory: CategoryFilterType;
  recentItems: WasteItem[];
  onSearchChange: (value: string) => void;
  onSelectItem: (item: WasteItem) => void;
  onSelectPopular: (itemLabel: string) => void;
  onClearRecent: () => void;
  /** 'hero' = compact, no card, sits inside the hero section. */
  variant?: 'card' | 'hero';
  /** Opens the camera scanner; shows a Scan button in the search bar when given. */
  onOpenScanner?: () => void;
}

export const popularItems = [
  { label: 'Banana Peel', icon: '🍌' },
  { label: 'Plastic Bottle', icon: '🥤' },
  { label: 'Battery', icon: '🔋' },
  { label: 'Paper', icon: '📄' },
  { label: 'Glass Bottle', icon: '🍾' },
  { label: 'Charger', icon: '🔌' },
];

export const SearchSection: React.FC<SearchSectionProps> = ({
  searchTerm,
  selectedCategory,
  recentItems,
  onSearchChange,
  onSelectItem,
  onSelectPopular,
  onClearRecent,
  variant = 'card',
  onOpenScanner,
}) => {
  const isHero = variant === 'hero';
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const searchResults = searchWasteItems(searchTerm, selectedCategory);
  const suggestions = searchResults.matches.slice(0, 6);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onSearchChange(val);
    setIsOpen(val.trim().length > 0);
    setSelectedIndex(-1);
  };

  const handleSelectSuggestion = (item: WasteItem) => {
    onSearchChange(item.name);
    onSelectItem(item);
    setIsOpen(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === 'Enter' && searchResults.exactMatch) {
        onSelectItem(searchResults.exactMatch);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const targetItem = selectedIndex >= 0 ? suggestions[selectedIndex] : suggestions[0];
      if (targetItem) {
        handleSelectSuggestion(targetItem);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    onSearchChange('');
    setIsOpen(false);
  };

  return (
    <section className={isHero ? 'w-full relative z-20' : 'max-w-3xl mx-auto px-4 w-full mb-12 relative z-10'}>
      <motion.div
        initial={{ opacity: 0, y: isHero ? 12 : 22 }}
        {...(isHero ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-40px' } })}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={isHero ? 'relative' : 'bg-[#0b2413]/95 border border-emerald-800/60 rounded-3xl p-6 sm:p-8 shadow-[0_0_35px_rgba(16,185,129,0.18)] hover:shadow-[0_0_45px_rgba(16,185,129,0.28)] transition-shadow relative overflow-hidden'}
      >
        {!isHero && (
          <>
            {/* Subtle top shimmer accent */}
            <div className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Where does your waste belong?
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Search any household item to get its instant segregation bin & disposal guide.
              </p>
            </div>
          </>
        )}

        {/* Search Input Container with Dropdown */}
        <div ref={containerRef} className="relative">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-400 group-focus-within:text-lime-300 transition-colors">
              <motion.span
                animate={!searchTerm ? { scale: [1, 1.15, 1] } : undefined}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Search className="w-5 h-5" />
              </motion.span>
            </div>

            <input
              type="text"
              value={searchTerm}
              onChange={handleInputChange}
              onFocus={() => setIsOpen(searchTerm.trim().length > 0)}
              onKeyDown={handleKeyDown}
              placeholder={isHero ? "Type any item, e.g. old phone" : "Search for an item (e.g. plastic bottle, battery)..."}
              aria-label="Search for a waste item"
              className={`w-full pl-12 ${onOpenScanner ? 'pr-36' : 'pr-11'} ${isHero ? 'py-5 text-lg shadow-[0_0_30px_rgba(16,185,129,0.25)] border-emerald-500/70' : 'py-4 text-base sm:text-lg border-emerald-700/60'} bg-[#07190c] border rounded-2xl shadow-inner placeholder-slate-400 text-white focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/30 transition-all`}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={handleClear}
                className={`absolute inset-y-0 ${onOpenScanner ? 'right-[6.75rem]' : 'right-0'} pr-3.5 flex items-center text-slate-400 hover:text-white focus:outline-none transition-colors cursor-pointer`}
                title="Clear search"
                aria-label="Clear search input"
              >
                <span className="w-7 h-7 rounded-full bg-emerald-900/60 hover:bg-emerald-800 flex items-center justify-center">
                  <X className="w-4 h-4 text-slate-200" />
                </span>
              </button>
            )}

            {onOpenScanner && (
              <button
                type="button"
                onClick={onOpenScanner}
                className="absolute inset-y-2 right-2 inline-flex items-center gap-1.5 px-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#06150a] text-sm font-extrabold shadow-[0_0_18px_rgba(190,242,100,0.35)] transition-colors cursor-pointer"
                aria-label="Scan an item with your camera"
              >
                <ScanLine className="w-4 h-4" /> Scan
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 right-0 top-full mt-2 bg-[#092212] border border-emerald-700/70 rounded-2xl shadow-2xl z-50 overflow-hidden py-1 max-h-72 overflow-y-auto"
              >
                {suggestions.length > 0 ? (
                  suggestions.map((item, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03, duration: 0.15 }}
                        onClick={() => handleSelectSuggestion(item)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected ? 'bg-emerald-900/80 text-white font-semibold' : 'hover:bg-emerald-950/60 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xl flex-shrink-0">{item.icon}</span>
                          <div className="min-w-0">
                            <span className="font-semibold text-sm block truncate text-white">{item.name}</span>
                            <span className="text-xs text-slate-400 block">{categoryLabel(item.category)}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${item.badgeBg} ${item.badgeText}`}>
                            {item.binColor}
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </motion.button>
                    );
                  })
                ) : (
                  <div className="px-4 py-4 text-center text-slate-300 text-sm">
                    No instant matches found. Press Enter to search.
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Popular & Recent Search Chips */}
        <div className="mt-4 space-y-2.5">
          {/* Popular items */}
          <div className={`flex flex-wrap items-center gap-2 ${isHero ? 'justify-start' : 'justify-center'}`}>
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mr-1">Popular:</span>
            {popularItems.map((item) => (
              <motion.button
                key={item.label}
                type="button"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectPopular(item.label)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#092212] hover:bg-[#0f321b] text-slate-200 text-xs sm:text-sm font-medium rounded-xl border border-emerald-700/60 shadow-xs hover:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-colors cursor-pointer"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Try Searching For suggestions box */}
          {!isHero && <div className="text-center text-xs text-slate-300 pt-1">
            <span className="font-semibold text-slate-200">Try searching for:</span>{' '}
            <button onClick={() => onSelectPopular('plastic bottle')} className="hover:underline text-emerald-400 font-semibold">plastic bottle</button>,{' '}
            <button onClick={() => onSelectPopular('banana peel')} className="hover:underline text-emerald-400 font-semibold">banana peel</button>,{' '}
            <button onClick={() => onSelectPopular('battery')} className="hover:underline text-emerald-400 font-semibold">battery</button>,{' '}
            <button onClick={() => onSelectPopular('paper')} className="hover:underline text-emerald-400 font-semibold">paper</button>, or{' '}
            <button onClick={() => onSelectPopular('glass bottle')} className="hover:underline text-emerald-400 font-semibold">glass bottle</button>
          </div>}

          {/* Recently searched items */}
          <AnimatePresence>
            {recentItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`flex flex-wrap items-center ${isHero ? 'justify-start' : 'justify-center'} gap-2 pt-2 border-t border-emerald-900/50 overflow-hidden`}
              >
                <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1 uppercase tracking-wider">
                  <History className="w-3 h-3 text-emerald-400" /> Recent:
                </span>
                {recentItems.map((item) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ y: -1, scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelectItem(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-200 text-xs font-semibold rounded-lg border border-emerald-700/60 transition-colors cursor-pointer"
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </motion.button>
                ))}
                <button
                  type="button"
                  onClick={onClearRecent}
                  className="text-[10px] text-slate-400 hover:text-slate-200 underline ml-1 cursor-pointer"
                >
                  Clear
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};
