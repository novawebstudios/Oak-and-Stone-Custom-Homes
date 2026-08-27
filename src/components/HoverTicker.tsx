import { useState } from 'react';

export interface HoverTickerCard {
  id: string | number;
  image: string;
  title: string;
  subtitle?: string;
  location?: string;
}

export interface HoverTickerProps {
  items: HoverTickerCard[];
  speed?: number; // duration in seconds for full loop
  cardWidth?: number; // px
  cardHeight?: number; // px
  gap?: number; // px
  fadeColor?: 'white' | 'black';
}

export default function HoverTicker({
  items = [],
  speed = 80,
  cardWidth = 320,
  cardHeight = 440,
  gap = 24,
  fadeColor = 'white',
}: HoverTickerProps) {
  const [activeCardId, setActiveCardId] = useState<string | number | null>(null);

  // Duplicate items twice to ensure seamless continuous infinite looping without gaps
  const tickerItems = [...items, ...items, ...items];

  const leftGradientClass = fadeColor === 'black'
    ? 'bg-gradient-to-r from-black via-black/80 to-transparent'
    : 'bg-gradient-to-r from-white via-white/80 to-transparent';

  const rightGradientClass = fadeColor === 'black'
    ? 'bg-gradient-to-l from-black via-black/80 to-transparent'
    : 'bg-gradient-to-l from-white via-white/80 to-transparent';

  return (
    <div className="w-full relative overflow-hidden select-none py-10">
      {/* Ambient Side Fade Overlays (White) */}
      <div className={`absolute left-0 top-0 bottom-0 w-24 ${leftGradientClass} z-20 pointer-events-none`} />
      <div className={`absolute right-0 top-0 bottom-0 w-24 ${rightGradientClass} z-20 pointer-events-none`} />

      {/* Infinite Continuous Ticker Track (Does NOT pause on hover) */}
      <div
        className="flex items-center w-max"
        style={{
          gap: `${gap}px`,
          animation: `hoverTickerLoop ${speed}s linear infinite`,
          animationPlayState: 'running',
        }}
      >
        {tickerItems.map((item, idx) => {
          const isHovered = activeCardId === `${item.id}-${idx}`;
          return (
            <div
              key={`${item.id}-${idx}`}
              onMouseEnter={() => setActiveCardId(`${item.id}-${idx}`)}
              onMouseLeave={() => setActiveCardId(null)}
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
              }}
              className={`relative shrink-0 rounded-none overflow-hidden border border-neutral-200 bg-white transition-all duration-500 cursor-pointer ${
                isHovered
                  ? 'scale-105 shadow-2xl z-30'
                  : 'shadow-xl'
              }`}
            >
              {/* Pristine Full Photo Image (No Text Overlay) */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover block transition-transform duration-700 pointer-events-none"
              />
            </div>
          );
        })}
      </div>

      {/* Global CSS Keyframes for Seamless Continuous Loop */}
      <style>{`
        @keyframes hoverTickerLoop {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333333%);
          }
        }
      `}</style>
    </div>
  );
}
