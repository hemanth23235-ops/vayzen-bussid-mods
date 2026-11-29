'use client';

import React from 'react';
import { Search, X, ArrowUpDown, Bus, Truck, Car, MapPin, Layers, Palette } from 'lucide-react';
import { normalizeCategory } from '@/lib/utils';
import { categories } from '@/data/categories';

interface ModFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  selectedSort: string;
  onSortChange: (sort: string) => void;
  totalCount: number;
}

const categoryIcons: Record<string, React.ReactNode> = {
  all: <Layers className="w-3.5 h-3.5" />,
  'bussid-buses': <Bus className="w-3.5 h-3.5" />,
  'bussid-liveries': <Palette className="w-3.5 h-3.5" />,
  'bussid-cars': <Car className="w-3.5 h-3.5" />,
  'bussid-trucks': <Truck className="w-3.5 h-3.5" />,
  'bussid-maps': <MapPin className="w-3.5 h-3.5" />,
};

export default function ModFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange,
  totalCount,
}: ModFiltersProps) {
  const sorts = [
    { id: 'newest', label: 'Latest Uploads' },
    { id: 'most-downloaded', label: 'Most Downloaded' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'oldest', label: 'Oldest' },
  ];

  return (
    <div className="space-y-4 mb-8">
      {/* Top Bar: Search and Sort */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Instant Search Bar */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-cyan" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search BUSSID mods (e.g. Scania Metrolink, Zedone, Thar, Capella, Signa, Wayanad)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-dark-900 border border-dark-700/80 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan transition shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort dropdown & Result Counter */}
        <div className="flex items-center gap-3 justify-between md:justify-end">
          <span className="text-xs text-gray-400 font-medium">
            <strong className="text-white font-mono">{totalCount}</strong> BUSSID mods found
          </span>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-brand-cyan" />
            <select
              value={selectedSort}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-dark-900 border border-dark-700/80 text-xs text-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-brand-cyan cursor-pointer transition"
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        <button
          onClick={() => onCategoryChange('all')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
            normalizeCategory(selectedCategory) === 'all'
              ? 'bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black shadow-cyan-sm'
              : 'bg-dark-900/80 hover:bg-dark-800 text-gray-400 hover:text-white border border-dark-750/80'
          }`}
        >
          {categoryIcons.all}
          <span>All Mods</span>
        </button>

        {categories.map((cat) => {
          const isSelected = normalizeCategory(selectedCategory) === normalizeCategory(cat.id);
          const cleanLabel = cat.name.replace(/^BUSSID\s+/i, '');
          const icon = categoryIcons[cat.id] || <Layers className="w-3.5 h-3.5" />;
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black shadow-cyan-sm'
                  : 'bg-dark-900/80 hover:bg-dark-800 text-gray-400 hover:text-white border border-dark-750/80'
              }`}
            >
              {icon}
              <span>{cleanLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
