import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

const ThemeCustomizer: React.FC = () => {
  const { 
    accentColor, 
    setAccentColor, 
    bgColors, 
    setBgColors,
    particleCount,
    setParticleCount
  } = useContext(ThemeContext);

  const handleBgColorChange = (part: 'color1' | 'color2', value: string) => {
    setBgColors({ ...bgColors, [part]: value });
  };

  return (
    <div className="relative z-0 w-full max-w-md p-6 bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-2xl font-sans">
      {/* Background Theme Selector */}
      <div onPointerDown={(e) => e.stopPropagation()}>
        <label className="block text-slate-300 text-sm font-medium mb-2">Background Gradient</label>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <input
              type="color"
              value={bgColors.color1}
              onChange={(e) => handleBgColorChange('color1', e.target.value)}
              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
              aria-label="Set background gradient start color"
            />
             <span className="text-xs text-slate-400">Start</span>
          </div>
          <div className="flex items-center space-x-2">
             <input
              type="color"
              value={bgColors.color2}
              onChange={(e) => handleBgColorChange('color2', e.target.value)}
              className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
              aria-label="Set background gradient end color"
            />
            <span className="text-xs text-slate-400">End</span>
          </div>
        </div>
      </div>

      {/* Accent Color Selector */}
      <div className="mt-6" onPointerDown={(e) => e.stopPropagation()}>
        <label className="block text-slate-300 text-sm font-medium mb-2">Accent Color</label>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
            aria-label="Set accent color"
          />
          <div className="w-8 h-8 rounded-full border-2 border-white/20" style={{ backgroundColor: accentColor }}/>
        </div>
      </div>
      
      {/* Particle Count Slider */}
      <div className="mt-6" onPointerDown={(e) => e.stopPropagation()}>
        <label htmlFor="particle-slider" className="flex justify-between items-center text-slate-300 text-sm font-medium mb-2">
          <span>Snow Particles</span>
          <span className="font-mono text-slate-400">{particleCount}</span>
        </label>
        <input
            id="particle-slider"
            type="range"
            min="0"
            max="500"
            step="10"
            value={particleCount}
            onChange={(e) => setParticleCount(Number(e.target.value))}
            className="w-full h-2 bg-slate-950/40 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};

export default ThemeCustomizer;