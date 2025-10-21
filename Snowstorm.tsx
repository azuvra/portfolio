import React, { useState, useEffect } from 'react';

interface Particle {
  id: number;
  style: React.CSSProperties & { '--drift': string; '--rotation': string };
}

const Snowstorm: React.FC<{ count: number; layer: 'background' | 'foreground' }> = ({ count, layer }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 3 + 1; // 1px to 4px
      const animationDuration = Math.random() * 7 + 5; // Faster: 5s to 12s
      const animationDelay = Math.random() * 15; // 0s to 15s delay
      const initialX = Math.random() * 100; // %
      const opacity = Math.random() * 0.7 + 0.3; // 0.3 to 1.0
      
      const drift = (Math.random() - 0.5) * 150; // Increased drift: -75px to +75px
      const rotation = Math.random() > 0.5 ? 1 : -1; // Tumble direction

      const style: Particle['style'] = {
        position: 'absolute',
        top: '-20px', // Start above the screen
        left: `${initialX}vw`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: 'white',
        borderRadius: '50%',
        opacity: opacity,
        zIndex: layer === 'background' ? -1 : 'auto',
        '--drift': `${drift}px`,
        '--rotation': `${rotation}`,
        animation: `snowfall ${animationDuration}s ${animationDelay}s linear infinite`,
        pointerEvents: 'none',
      };

      return {
        id: i,
        style: style,
      };
    });
    setParticles(newParticles);
  }, [count, layer]);
  
  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: layer === 'foreground' ? 1000 : 'auto'
  };

  return (
    <div style={containerStyle}>
      {particles.map(p => (
        <div key={p.id} style={p.style} />
      ))}
    </div>
  );
};

export default Snowstorm;