import React from 'react';
import clsx from 'clsx';
import { PRESET_COLORS } from '../data/colors';
import { Check } from 'lucide-react';

export default function ColorPalette({ selectedColor, onColorSelect }) {
    return (
        <div className="flex flex-col gap-6 mt-4 pb-2">
            {Object.entries(PRESET_COLORS).map(([category, colors]) => (
                <div key={category} className="flex flex-col gap-3">
                    <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
                        {category}
                    </h3>
                    <div className="grid grid-cols-5 gap-3">
                        {colors.map((color) => {
                            const isSelected = selectedColor.toUpperCase() === color.hex.toUpperCase();
                            return (
                                <button
                                    key={color.hex}
                                    onClick={() => onColorSelect(color.hex)}
                                    className={clsx(
                                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110 focus:outline-none",
                                        isSelected
                                            ? "ring-2 ring-brand-accent ring-offset-2 ring-offset-brand-panel"
                                            : "ring-1 ring-zinc-700 hover:ring-zinc-500"
                                    )}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                    aria-label={`Select ${color.name}`}
                                >
                                    {isSelected && (
                                        <Check
                                            className={clsx(
                                                "w-5 h-5",
                                                // If color is light, make checkmark dark, else light
                                                color.hex === '#FFFFFF' || color.hex === '#FFFDD0' || color.hex === '#E5E5E5'
                                                    ? "text-black"
                                                    : "text-white"
                                            )}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
