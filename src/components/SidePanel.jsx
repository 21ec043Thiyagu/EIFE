import React, { useState } from 'react';
import ZoneSelector from './ZoneSelector';
import ColorPalette from './ColorPalette';
import LivePreview from './LivePreview';
import { ALL_COLORS } from '../data/colors';
import { Undo2, Redo2, RefreshCcw, Download, Share2, Check } from 'lucide-react';
import clsx from 'clsx';

export default function SidePanel({
    activeZone,
    setActiveZone,
    zoneColors,
    setZoneColor,
    resetAll,
    saveDesign,
    undo,
    redo,
    canUndo,
    canRedo
}) {
    const [copiedUrl, setCopiedUrl] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopiedUrl(true);
        setTimeout(() => setCopiedUrl(false), 2000);
    };

    const getColorName = (hex) => ALL_COLORS[hex.toUpperCase()] || 'Custom Color';

    return (
        <div className="w-full lg:w-[400px] h-full bg-brand-panel border-l border-brand-border flex flex-col shadow-2xl animate-fade-in relative z-10">

            {/* Top Header Actions */}
            <div className="p-6 pb-2 flex items-center justify-between border-b border-brand-border">
                <h2 className="text-xl font-heading tracking-wide text-white">CUSTOMIZE</h2>
                <div className="flex gap-2">
                    <button
                        onClick={undo}
                        disabled={!canUndo}
                        className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
                        title="Undo"
                    >
                        <Undo2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={redo}
                        disabled={!canRedo}
                        className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
                        title="Redo"
                    >
                        <Redo2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={resetAll}
                        className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white transition"
                        title="Reset All"
                    >
                        <RefreshCcw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto HideScrollbar p-6 pt-4 flex flex-col gap-6">

                {/* Zone Tabs */}
                <section>
                    <ZoneSelector activeZone={activeZone} setActiveZone={setActiveZone} />
                </section>

                {/* Selected Zone Label */}
                <div className="flex justify-between items-end">
                    <h3 className="text-2xl font-bold capitalize text-white font-heading tracking-wider">
                        {activeZone}
                    </h3>
                    <span className="text-sm font-medium text-zinc-400">
                        {getColorName(zoneColors[activeZone])}
                    </span>
                </div>

                {/* Color Grid */}
                <section>
                    <ColorPalette
                        selectedColor={zoneColors[activeZone]}
                        onColorSelect={(color) => setZoneColor(activeZone, color)}
                    />
                </section>

                <hr className="border-brand-border" />

                {/* Design Summary Content */}
                <section className="flex flex-col gap-4">
                    <h3 className="text-lg font-heading tracking-wide text-zinc-300">YOUR DESIGN SUMMARY</h3>

                    <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                        {Object.entries(zoneColors).map(([zone, color]) => (
                            <div key={zone} className="flex items-center gap-3">
                                <div
                                    className="w-6 h-6 rounded-md shadow-sm border border-zinc-700"
                                    style={{ backgroundColor: color }}
                                />
                                <div className="flex flex-col">
                                    <span className="text-xs text-zinc-500 capitalize">{zone}</span>
                                    <span className="text-sm text-zinc-200 truncate pr-2 max-w-[100px]">{getColorName(color)}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Small Preview */}
                    <div className="mt-2">
                        <LivePreview zoneColors={zoneColors} />
                    </div>
                </section>

            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-brand-border bg-brand-panel flex gap-3">
                <button
                    onClick={saveDesign}
                    className="flex-1 bg-white text-black font-semibold rounded-full py-3 px-4 flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
                >
                    <Download className="w-5 h-5" />
                    Save Design
                </button>
                <button
                    onClick={handleShare}
                    className={clsx(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                        copiedUrl
                            ? "bg-green-500 text-white"
                            : "bg-zinc-800 text-zinc-300 hover:bg-brand-accent hover:text-white"
                    )}
                    title={copiedUrl ? "Copied!" : "Share URL"}
                >
                    {copiedUrl ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                </button>
            </div>

        </div>
    );
}
