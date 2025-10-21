import React, { createContext, useState, ReactNode } from 'react';

type BgColors = {
  color1: string;
  color2: string;
};

interface ThemeContextType {
  accentColor: string;
  setAccentColor: (color: string) => void;
  bgColors: BgColors;
  setBgColors: (colors: BgColors) => void;
  particleCount: number;
  setParticleCount: (count: number) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  accentColor: '#15803d', // Default dark green
  setAccentColor: () => {},
  bgColors: { color1: '#030712', color2: '#1f2937' }, // Default grayish black to grayish
  setBgColors: () => {},
  particleCount: 150,
  setParticleCount: () => {},
});

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accentColor, setAccentColor] = useState('#15803d');
  const [bgColors, setBgColors] = useState<BgColors>({ color1: '#030712', color2: '#1f2937' });
  const [particleCount, setParticleCount] = useState(150);

  const value = {
    accentColor,
    setAccentColor,
    bgColors,
    setBgColors,
    particleCount,
    setParticleCount,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};