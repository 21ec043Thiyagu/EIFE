import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SneakerCanvas from './components/SneakerCanvas';
import SidePanel from './components/SidePanel';
import { useCustomizer } from './hooks/useCustomizer';
import { FlipHorizontal } from 'lucide-react';

function App() {
  const customizerState = useCustomizer();
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark text-white overflow-hidden">
      <Navbar />

      <main className="flex-1 flex flex-col lg:flex-row relative">

        {/* Left Side: 3D-like viewer */}
        <section className="flex-1 flex flex-col relative items-center justify-center p-4 lg:p-12 min-h-[50vh]">
          {/* Controls Overlay */}
          <div className="absolute top-6 left-6 z-10">
            <h2 className="text-3xl lg:text-5xl font-heading tracking-widest text-zinc-100 uppercase opacity-30 select-none">
              NBY INSPIRED
              <br />
              AIR VORTEX
            </h2>
          </div>

          <div className="absolute top-6 right-6 lg:right-12 z-10 flex gap-3">
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-4 py-2 bg-zinc-800/80 hover:bg-zinc-700/80 text-white rounded-full flex items-center justify-center gap-2 backdrop-blur-md transition-all shadow-lg"
            >
              <FlipHorizontal className="w-5 h-5" />
              <span className="text-sm font-semibold hidden sm:inline">Flip View</span>
            </button>
            <button
              onClick={() => customizerState.applyPreset("Ocean")}
              className="px-4 py-2 text-sm font-semibold bg-blue-600/80 hover:bg-blue-500/80 text-white rounded-full transition-all shadow-lg"
            >
              Preset: Ocean
            </button>
            <button
              onClick={() => customizerState.applyPreset("Fire")}
              className="px-4 py-2 text-sm font-semibold bg-red-600/80 hover:bg-red-500/80 text-white rounded-full transition-all shadow-lg hidden sm:block"
            >
              Preset: Fire
            </button>
          </div>

          <SneakerCanvas
            zoneColors={customizerState.zoneColors}
            activeZone={customizerState.activeZone}
            setActiveZone={customizerState.setActiveZone}
            isFlipped={isFlipped}
            className="z-0 animate-slide-up"
          />
        </section>

        {/* Right Side: Configuration Panel */}
        <SidePanel {...customizerState} />

      </main>
    </div>
  );
}

export default App;
