import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WasteCategory, wasteData, WasteItem, categoryLabel } from '../data/wasteData';

export type CategoryFilterType = 'All' | WasteCategory;

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (cat: CategoryFilterType) => void;
  filteredItems: WasteItem[];
  onSelectItem: (item: WasteItem) => void;
  activeItemId?: string;
}

export const filterCategories: { label: CategoryFilterType; icon: string; count: number }[] = [
  { label: 'All', icon: '🌐', count: wasteData.length },
  { label: 'Wet', icon: '🍌', count: wasteData.filter((i) => i.category === 'Wet').length },
  { label: 'Dry', icon: '📄', count: wasteData.filter((i) => i.category === 'Dry').length },
  { label: 'Recyclable', icon: '🥤', count: wasteData.filter((i) => i.category === 'Recyclable').length },
  { label: 'E-Waste', icon: '🔌', count: wasteData.filter((i) => i.category === 'E-Waste').length },
  { label: 'Hazardous', icon: '🔋', count: wasteData.filter((i) => i.category === 'Hazardous').length },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  filteredItems,
  onSelectItem,
  activeItemId,
}) => {
  return (
    <section className="max-w-4xl mx-auto px-4 mb-10 relative z-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {filterCategories.map((cat) => {
          const isActive = selectedCategory === cat.label;
          return (
            <motion.button
              key={cat.label}
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectCategory(cat.label)}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                isActive
                  ? 'text-white border-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.3)]'
                  : 'bg-[#0b2413] hover:bg-[#0f321b] text-slate-200 border-emerald-800/60'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCategoryPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 bg-emerald-600 rounded-[11px] -z-0"
                />
              )}
              <span className="relative z-10">{cat.icon}</span>
              <span className="relative z-10">{cat.label}</span>
              <span
                className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-emerald-950 text-emerald-200' : 'bg-emerald-950/80 text-emerald-400'
                }`}
              >
                {cat.count}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Grid of Items in Currently Filtered Category */}
      <AnimatePresence mode="wait">
        {selectedCategory !== 'All' && (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0b2413]/95 border border-emerald-800/60 rounded-2xl p-5 mb-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {categoryLabel(selectedCategory)} Items ({filteredItems.length})
              </h4>
              <span className="text-[11px] text-slate-400 font-medium">Click an item to view guide</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {filteredItems.map((item, idx) => {
                const isSelectedItem = activeItemId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.02, 0.25), duration: 0.2 }}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectItem(item)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelectedItem
                        ? 'bg-emerald-600 text-white border-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.3)]'
                        : 'bg-[#07190c] hover:bg-[#0e2a16] text-slate-200 border-emerald-800/50 shadow-xs'
                    }`}
                  >
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    <span className="text-xs font-semibold truncate">{item.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
