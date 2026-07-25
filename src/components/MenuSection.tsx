import React, { useState } from 'react';
import { Search, Filter, Star, Clock, Plus, Flame, Sparkles, Utensils } from 'lucide-react';
import { CategoryId, DietaryTag, MenuItem, SelectedCustomization } from '../types';
import { MENU_ITEMS } from '../data/moruyaData';
import { ItemCustomizationModal } from './ItemCustomizationModal';

interface MenuSectionProps {
  onAddToCartDirect: (item: MenuItem) => void;
  onAddToCartCustomized: (
    item: MenuItem,
    quantity: number,
    options: SelectedCustomization[],
    instructions: string
  ) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const CATEGORIES: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'all', label: 'All Menu', icon: '🍽️' },
  { id: 'burgers', label: 'Burgers & Rolls', icon: '🍔' },
  { id: 'seafood', label: 'Seafood & Chips', icon: '🐟' },
  { id: 'loaded-fries', label: 'Loaded Fries & Sides', icon: '🍟' },
  { id: 'drinks', label: 'Drinks & Shakes', icon: '🥤' },
  { id: 'desserts', label: 'Desserts & Coffee', icon: '🍰' },
];

const DIETARY_FILTERS: DietaryTag[] = [
  'Popular',
  'Chef-Special',
  'Vegetarian',
  'Gluten-Free',
  'Spicy',
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCartDirect,
  onAddToCartCustomized,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag | null>(null);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Dietary filter
    if (selectedDietary && !item.tags.includes(selectedDietary)) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
      return matchName || matchDesc || matchTags;
    }
    return true;
  });

  return (
    <section className="py-12 bg-stone-950 text-stone-100 min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <span className="text-amber-500 font-semibold text-xs uppercase tracking-widest flex items-center gap-1.5 mb-1">
              <Utensils className="w-4 h-4" /> Freshly Prepared Daily in Moruya
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              Moruya Eats Menu
            </h2>
            <p className="text-stone-400 text-sm mt-1">
              Select items to customize toppings, sauces, and sizes.
            </p>
          </div>

          {/* Quick Stats or Filter Count */}
          <div className="flex items-center gap-3">
            <span className="bg-stone-900 border border-stone-800 text-stone-300 text-xs px-3 py-1.5 rounded-full font-medium">
              Showing <strong className="text-amber-400">{filteredItems.length}</strong> delicious items
            </span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/10'
                    : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dietary Tag Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-stone-400 font-medium uppercase tracking-wider mr-1">
            Filter:
          </span>
          <button
            onClick={() => setSelectedDietary(null)}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              selectedDietary === null
                ? 'bg-stone-100 text-stone-900 border-stone-100 font-bold'
                : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700'
            }`}
          >
            All
          </button>
          {DIETARY_FILTERS.map((tag) => {
            const isSelected = selectedDietary === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedDietary(isSelected ? null : tag)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  isSelected
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500 font-bold'
                    : 'bg-stone-900 text-stone-400 border-stone-800 hover:border-stone-700'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
            <Search className="w-10 h-10 text-stone-500 mx-auto" />
            <h3 className="text-lg font-bold text-stone-200">No items match your search</h3>
            <p className="text-xs text-stone-400">
              Try clearing filters or searching for something else like "burger", "fish", or "shake".
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDietary(null);
                setSearchQuery('');
              }}
              className="bg-amber-500 text-stone-950 font-bold text-xs px-4 py-2 rounded-lg hover:bg-amber-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-stone-900 border border-stone-800 hover:border-stone-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Food Image */}
                <div
                  className="relative h-48 overflow-hidden bg-stone-800 cursor-pointer"
                  onClick={() => setCustomizingItem(item)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80" />

                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold text-amber-400 flex items-center gap-1 border border-stone-800">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{item.rating}</span>
                    <span className="text-stone-400 font-normal text-[10px]">({item.reviewCount})</span>
                  </div>

                  {/* Prep time */}
                  <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-medium text-stone-300 flex items-center gap-1 border border-stone-800">
                    <Clock className="w-3 h-3 text-stone-400" />
                    <span>{item.prepTimeMinutes}m</span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 right-3 bg-amber-500 text-stone-950 px-3 py-1 rounded-lg font-black text-sm shadow">
                    ${item.price.toFixed(2)}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 cursor-pointer" onClick={() => setCustomizingItem(item)}>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase font-bold bg-stone-800 text-amber-400 px-2 py-0.5 rounded border border-stone-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-bold font-serif text-stone-100 group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>

                    <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-2 border-t border-stone-800/80">
                    {/* Customize button */}
                    <button
                      onClick={() => setCustomizingItem(item)}
                      className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-stone-700/80 transition-colors text-center"
                    >
                      {item.customizationGroups ? 'Customize Order' : 'Details'}
                    </button>

                    {/* Quick Add button */}
                    <button
                      onClick={() => onAddToCartDirect(item)}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold p-2.5 rounded-xl shadow transition-all active:scale-95 flex items-center justify-center gap-1 text-xs"
                      title="Quick Add to Cart"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span className="hidden xs:inline">Add</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Item Customization Modal */}
      {customizingItem && (
        <ItemCustomizationModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={onAddToCartCustomized}
        />
      )}
    </section>
  );
};
