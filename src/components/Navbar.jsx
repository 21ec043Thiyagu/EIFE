import React from 'react';
import { Palette } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="w-full h-16 bg-brand-panel border-b border-brand-border flex flex-row items-center justify-between px-6 z-50">
            <div className="flex items-center gap-3 w-full">
                <Palette className="w-6 h-6 text-brand-accent" />
                <h1 className="text-2xl font-heading tracking-widest text-white mt-1">
                    CUSTOMIZE YOUR KICKS
                </h1>
            </div>
            <div className="text-sm font-medium text-zinc-400 uppercase tracking-widest whitespace-nowrap hidden sm:block">
                Nike By You Inspired
            </div>
        </nav>
    );
}
