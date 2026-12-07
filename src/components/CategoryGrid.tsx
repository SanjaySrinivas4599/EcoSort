import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Apple, Package, Recycle, Cpu, AlertTriangle, Layers, ChevronDown, Search, ArrowRight } from 'lucide-react';
import { wasteData, WasteItem, WasteCategory } from '../data/wasteData';
import { AnimatedCounter } from './AnimatedCounter';

export interface CategoryInfo {
  id: WasteCategory;
  name: string;
  binColor: string;
  badgeBg: string;
  badgeText: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  icon: React.ReactNode;
  description: string;
}

const categoryDefs: CategoryInfo[] = [
  {
    id: 'Wet',
    name: 'Wet Items',
    binColor: 'Green Bin',
    badgeBg: 'bg-emerald-950/80',
    badgeText: 'text-emerald-300',
    borderColor: 'border-emerald-800/60',
    iconBg: 'bg-emerald-950/80',
    iconColor: 'text-emerald-400',
    icon: <Apple className="w-5 h-5" />,
    description: 'Organic & compostable kitchen scraps, fruit/vegetable peels, food leftovers, garden waste, and tea grounds.',
  },
  {
    id: 'Dry',
    name: 'Dry Items',
    binColor: 'Blue Bin',
    badgeBg: 'bg-sky-950/80',
    badgeText: 'text-sky-300',
    borderColor: 'border-sky-800/60',
    iconBg: 'bg-sky-950/80',
    iconColor: 'text-sky-400',
    icon: <Package className="w-5 h-5" />,
    description: 'Non-recyclable paper, cardboard packaging, old textiles, rubber, pencils, erasers, and non-recyclable items.',
  },
  {
    id: 'Recyclable',
    name: 'Recyclable Items',
    binColor: 'Yellow Bin',
    badgeBg: 'bg-teal-950/80',
    badgeText: 'text-teal-300',
    borderColor: 'border-teal-800/60',
    iconBg: 'bg-teal-950/80',
    iconColor: 'text-teal-400',
    icon: <Recycle className="w-5 h-5" />,
    description: 'Clean materials: PET bottles, glass jars, aluminium/tin cans, metal utensils, and HDPE containers.',
  },
  {
    id: 'E-Waste',
    name: 'E-Waste Items',
    binColor: 'Orange Bin',
    badgeBg: 'bg-amber-950/80',
    badgeText: 'text-amber-300',
    borderColor: 'border-amber-800/60',
    iconBg: 'bg-amber-950/80',
    iconColor: 'text-amber-400',
    icon: <Cpu className="w-5 h-5" />,
    description: 'Discarded electronics, smartphones, laptops, chargers, cables, remotes, keyboards, power banks, and appliances.',
  },
  {
    id: 'Hazardous',
    name: 'Hazardous Items',
    binColor: 'Red Bin',
    badgeBg: 'bg-rose-950/80',
    badgeText: 'text-rose-300',
    borderColor: 'border-rose-800/60',
    iconBg: 'bg-rose-950/80',
    iconColor: 'text-rose-400',
    icon: <AlertTriangle className="w-5 h-5" />,
    description: 'Toxic chemicals, paint tins, AA/AAA/Lithium batteries, tube lights, expired medicines, bio-medical sharps, and sanitary pads.',
  },
];

interface CategoryGridProps {
  onSelectItem: (item: WasteItem) => void;
  onSelectCategory?: (category: WasteCategory) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectItem, onSelectCategory }) => {
  const [expandedCategory, setExpandedCategory] = useState<WasteCategory | null>(null);
  const [categorySearchQuery, setCategorySearchQuery] = useState('');

  const countsMap = wasteData.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const totalItems = wasteData.length;

  const handleToggleCategory = (category: WasteCategory) => {
    if (expandedCategory === category) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(category);
      setCategorySearchQuery('');
      if (onSelectCategory) {
        onSelectCategory(category);
      }
    }
  };

  const currentCategoryItems = expandedCategory
    ? wasteData.filter((item) => item.category === expandedCategory)
    : [];

  const filteredItems = currentCategoryItems.filter((item) => {
    if (!categorySearchQuery.trim()) return true;
    const q = categorySearchQuery.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(q) ||
      item.subcategory.toLowerCase().includes(q) ||
      item.aliases.some((a) => a.toLowerCase().includes(q))
    );
  });

  const activeCategoryDef = categoryDefs.find((c) => c.id === expandedCategory);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-3 border-b border-emerald-900/50 pb-4"
      >
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800/80 text-xs font-semibold mb-2">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Prototype Knowledge Base</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Explore Waste Categories
          </h2>
        </div>
        <div className="text-left sm:text-right text-xs text-slate-300 font-medium">
          <span className="font-bold text-white block text-sm">
            EcoSort currently covers {totalItems} waste items across 5 categories.
          </span>
          <span className="text-slate-400">Indexed local taxonomy dataset</span>
        </div>
      </motion.div>

      {/* 5 Dynamic Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {categoryDefs.map((cat, idx) => {
          const itemCount = countsMap[cat.id] || 0;
          const isExpanded = expandedCategory === cat.id;

          return (
            <motion.div
              key={cat.id}
              onClick={() => handleToggleCategory(cat.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`bg-[#0b2413]/95 border ${
                isExpanded ? 'ring-2 ring-emerald-400 border-emerald-400' : cat.borderColor
              } rounded-2xl p-5 shadow-lg hover:shadow-[0_12px_30px_-8px_rgba(16,185,129,0.28)] hover:border-emerald-500/80 transition-all text-left flex flex-col justify-between group cursor-pointer relative overflow-hidden`}
            >
              {/* Hover Gloss Sweep */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-emerald-300/10 to-transparent" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className={`w-10 h-10 rounded-xl ${cat.iconBg} ${cat.iconColor} flex items-center justify-center border border-emerald-800/60`}
                  >
                    {cat.icon}
                  </motion.div>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${cat.badgeBg} ${cat.badgeText} border border-emerald-700/50`}>
                    {cat.binColor}
                  </span>
                </div>

                {/* Big Dynamic Count */}
                <div className="mb-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight block">
                    <AnimatedCounter value={itemCount} />
                  </span>
                  <span className="text-sm font-bold text-emerald-300 block">
                    {cat.name}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {cat.description}
                </p>
              </div>

              {/* View / Hide Items Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleCategory(cat.id);
                }}
                className={`w-full pt-3 border-t border-emerald-900/60 flex items-center justify-between text-xs font-semibold ${
                  isExpanded ? 'text-emerald-400' : 'text-slate-200 group-hover:text-emerald-300'
                } transition-colors cursor-pointer`}
              >
                <span>{isExpanded ? 'Hide Items' : 'View Items'}</span>
                <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Category Items Grid Drawer */}
      <AnimatePresence>
        {expandedCategory && activeCategoryDef && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#0b2413]/95 border border-emerald-800/80 rounded-2xl p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-emerald-900/60">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{activeCategoryDef.icon}</span>
                  <h3 className="text-xl font-bold text-white">
                    {activeCategoryDef.name} ({currentCategoryItems.length} items)
                  </h3>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Click any item below to open its full disposal guide and instructions.
                </p>
              </div>

              {/* Quick Filter inside expanded category */}
              <div className="relative max-w-xs w-full">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder={`Filter ${activeCategoryDef.name}...`}
                  value={categorySearchQuery}
                  onChange={(e) => setCategorySearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-[#07190c] border border-emerald-700 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>
            </div>

            {filteredItems.length > 0 ? (
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.03 }
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
              >
                {filteredItems.map((item) => (
                  <motion.button
                    key={item.id}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ scale: 1.02, x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="bg-[#07190c] hover:bg-[#0e2a16] border border-emerald-800/60 hover:border-emerald-500/80 rounded-xl p-3 shadow-xs transition-all text-left flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <motion.span whileHover={{ scale: 1.25 }} className="text-xl flex-shrink-0">
                        {item.icon}
                      </motion.span>
                      <div className="truncate">
                        <h4 className="text-xs font-bold text-white truncate group-hover:text-emerald-300">
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {item.subcategory}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all flex-shrink-0 ml-2" />
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-8 text-slate-300 text-sm">
                {categorySearchQuery ? (
                  <p>No items found matching &ldquo;{categorySearchQuery}&rdquo; in this category.</p>
                ) : (
                  <p>No items available in this category yet.</p>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
