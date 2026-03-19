import React from 'react';
import clsx from 'clsx';

const ZONES = [
    { id: 'sole', label: 'Sole' },
    { id: 'midsole', label: 'Midsole' },
    { id: 'upper', label: 'Upper' },
    { id: 'tongue', label: 'Tongue' },
    { id: 'laces', label: 'Laces' },
];

export default function ZoneSelector({ activeZone, setActiveZone }) {
    return (
        <div className="flex flex-row overflow-x-auto HideScrollbar w-full border-b border-brand-border pb-1">
            <div className="flex gap-2">
                {ZONES.map((zone) => {
                    const isActive = activeZone === zone.id;
                    return (
                        <button
                            key={zone.id}
                            onClick={() => setActiveZone(zone.id)}
                            className={clsx(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap",
                                isActive
                                    ? "bg-brand-accent text-white shadow-[0_0_10px_rgba(255,107,0,0.5)]"
                                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
                            )}
                        >
                            {zone.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
