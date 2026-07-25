import React, { useState } from 'react';
import { X, Plus, Minus, Check, Star, Clock, ShieldAlert } from 'lucide-react';
import { MenuItem, SelectedCustomization } from '../types';

interface ItemCustomizationModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    options: SelectedCustomization[],
    instructions: string
  ) => void;
}

export const ItemCustomizationModal: React.FC<ItemCustomizationModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  // Initialize default options for required groups
  const [selectedOptions, setSelectedOptions] = useState<SelectedCustomization[]>(() => {
    const defaults: SelectedCustomization[] = [];
    if (item.customizationGroups) {
      item.customizationGroups.forEach((group) => {
        if (group.required && group.options.length > 0) {
          defaults.push({
            groupId: group.id,
            groupName: group.name,
            optionId: group.options[0].id,
            optionName: group.options[0].name,
            price: group.options[0].price,
          });
        }
      });
    }
    return defaults;
  });

  const handleOptionToggle = (
    groupId: string,
    groupName: string,
    optionId: string,
    optionName: string,
    optionPrice: number,
    isRequired: boolean
  ) => {
    setSelectedOptions((prev) => {
      if (isRequired) {
        // Single selection for required group
        const filtered = prev.filter((opt) => opt.groupId !== groupId);
        return [
          ...filtered,
          {
            groupId,
            groupName,
            optionId,
            optionName,
            price: optionPrice,
          },
        ];
      } else {
        // Toggle selection for optional group
        const exists = prev.some((opt) => opt.groupId === groupId && opt.optionId === optionId);
        if (exists) {
          return prev.filter((opt) => !(opt.groupId === groupId && opt.optionId === optionId));
        } else {
          return [
            ...prev,
            {
              groupId,
              groupName,
              optionId,
              optionName,
              price: optionPrice,
            },
          ];
        }
      }
    });
  };

  const isOptionSelected = (groupId: string, optionId: string) => {
    return selectedOptions.some((opt) => opt.groupId === groupId && opt.optionId === optionId);
  };

  // Calculate unit price including selected option additions
  const optionsExtraPrice = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  const unitPrice = item.price + optionsExtraPrice;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedOptions, specialInstructions);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-stone-900 border border-stone-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl text-stone-100">
        
        {/* Modal Header with Image */}
        <div className="relative h-56 sm:h-64 shrink-0 bg-stone-800">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-stone-950/80 hover:bg-stone-950 text-stone-300 hover:text-white w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 space-y-1">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-stone-950 font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                ${item.price.toFixed(2)} AUD
              </span>
              <span className="flex items-center gap-1 text-xs text-stone-300 bg-stone-900/80 px-2 py-0.5 rounded-full">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {item.rating} ({item.reviewCount} reviews)
              </span>
              <span className="flex items-center gap-1 text-xs text-stone-300 bg-stone-900/80 px-2 py-0.5 rounded-full">
                <Clock className="w-3 h-3 text-stone-400" />
                {item.prepTimeMinutes} mins
              </span>
            </div>
            <h2 className="text-xl font-bold font-serif text-white">{item.name}</h2>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 text-sm text-stone-300">
          <p className="text-stone-300 leading-relaxed">{item.description}</p>

          {/* Dietary tags */}
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="bg-stone-800 text-amber-400 text-xs px-2.5 py-1 rounded-md border border-stone-700/80"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Customization Groups */}
          {item.customizationGroups && item.customizationGroups.length > 0 && (
            <div className="space-y-5 pt-2">
              {item.customizationGroups.map((group) => (
                <div key={group.id} className="bg-stone-800/60 p-4 rounded-xl border border-stone-700/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-stone-200 text-sm flex items-center gap-2">
                      <span>{group.name}</span>
                      {group.required ? (
                        <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded font-bold uppercase">
                          Required
                        </span>
                      ) : (
                        <span className="text-[10px] bg-stone-700 text-stone-400 px-2 py-0.5 rounded uppercase">
                          Optional
                        </span>
                      )}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {group.options.map((option) => {
                      const selected = isOptionSelected(group.id, option.id);
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            handleOptionToggle(
                              group.id,
                              group.name,
                              option.id,
                              option.name,
                              option.price,
                              group.required
                            )
                          }
                          className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-all ${
                            selected
                              ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                              : 'bg-stone-900/60 border-stone-800 text-stone-300 hover:border-stone-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold ${
                                selected
                                  ? 'bg-amber-500 text-stone-950'
                                  : 'border border-stone-600'
                              }`}
                            >
                              {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <span>{option.name}</span>
                          </div>
                          <span className="text-xs font-semibold">
                            {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Included'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Special Instructions */}
          <div className="space-y-2">
            <label className="block font-semibold text-stone-200 text-sm">
              Special Request or Dietary Notes
            </label>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra sauce on side, no pickles, allergy notes..."
              rows={2}
              className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-stone-100 placeholder-stone-500 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex items-center gap-4 shrink-0">
          {/* Quantity Controls */}
          <div className="flex items-center bg-stone-800 border border-stone-700 rounded-xl p-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-9 h-9 flex items-center justify-center text-stone-300 hover:text-white transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-bold text-stone-100">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-9 h-9 flex items-center justify-center text-stone-300 hover:text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add Button */}
          <button
            onClick={handleAdd}
            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md active:scale-98 flex items-center justify-between"
          >
            <span>Add to Order</span>
            <span>${totalPrice.toFixed(2)} AUD</span>
          </button>
        </div>

      </div>
    </div>
  );
};
