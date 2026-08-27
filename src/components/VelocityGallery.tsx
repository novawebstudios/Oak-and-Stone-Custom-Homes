import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  AnimatePresence,
} from 'framer-motion';

export interface GalleryItem {
  id: string | number;
  src: string;
  alt?: string;
  title?: string;
  category?: string;
}

export interface VelocityGalleryProps {
  rowAImages?: GalleryItem[];
  rowBImages?: GalleryItem[];
  rowAVelocity?: number;
  rowBVelocity?: number;
  scrollSensitivity?: number;
  imageWidth?: number;
  imageHeight?: number;
  gap?: number;
  rowGap?: number;
  showGradients?: boolean;
  fadeColor?: 'white' | 'black';
}

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function VelocityRow({
  children,
  baseVelocity = 1.2,
  direction = 1,
  scrollSensitivity = 0.8,
}: {
  children: React.ReactNode;
  baseVelocity?: number;
  direction?: number;
  scrollSensitivity?: number;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 300 });

  const velocityFactor = useTransform(
    smoothVelocity,
    [-1000, 1000],
    [-scrollSensitivity, scrollSensitivity],
    { clamp: false }
  );

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const directionFactor = useRef(direction);

  useAnimationFrame((_, delta) => {
    const velocity = velocityFactor.get();
    // Gentle base drift speed + subtle scroll acceleration
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    moveBy += directionFactor.current * velocity * (delta / 250);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex select-none">
      <motion.div
        style={{ x }}
        className="flex whitespace-nowrap"
        drag="x"
        dragElastic={0.2}
        dragMomentum={false}
        onDrag={(_, info) => {
          baseX.set(baseX.get() + info.delta.x / 10);
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
}

export default function VelocityGallery({
  rowAImages = [],
  rowBImages = [],
  rowAVelocity = 0.5,
  rowBVelocity = 0.5,
  scrollSensitivity = 0.3,
  imageWidth = 330,
  imageHeight = 220,
  gap = 20,
  rowGap = 20,
  showGradients = true,
  fadeColor = 'white',
}: VelocityGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const leftGradientClass = fadeColor === 'black'
    ? 'bg-gradient-to-r from-black via-black/80 to-transparent'
    : 'bg-gradient-to-r from-white via-white/80 to-transparent';

  const rightGradientClass = fadeColor === 'black'
    ? 'bg-gradient-to-l from-black via-black/80 to-transparent'
    : 'bg-gradient-to-l from-white via-white/80 to-transparent';

  const renderRow = (items: GalleryItem[], rowName: string) =>
    items.map((item, idx) => (
      <div
        key={`${rowName}-${item.id || idx}`}
        onClick={() => setSelectedImage(item)}
        style={{
          width: `${imageWidth}px`,
          height: `${imageHeight}px`,
          marginLeft: `${gap / 2}px`,
          marginRight: `${gap / 2}px`,
        }}
        className="relative shrink-0 overflow-hidden rounded-none border border-neutral-200 bg-white group cursor-pointer shadow-lg transition-all duration-300 transform hover:scale-105 z-10"
      >
        {/* Pristine Image (No Text Overlay, Clean Light Border) */}
        <img
          src={item.src}
          alt={item.alt || `${rowName} ${idx + 1}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover block pointer-events-none transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    ));

  return (
    <div className="relative w-full overflow-hidden py-4">
      {/* Both Rows Moving in Unison */}
      <div className="w-full flex flex-col" style={{ gap: `${rowGap}px` }}>
        {/* Top Row: GATHER (Moves left-to-right) */}
        {rowAImages.length > 0 && (
          <VelocityRow
            baseVelocity={rowAVelocity}
            direction={1}
            scrollSensitivity={scrollSensitivity}
          >
            {renderRow(rowAImages, 'Gather')}
          </VelocityRow>
        )}

        {/* Bottom Row: UNWIND (Moves right-to-left) */}
        {rowBImages.length > 0 && (
          <VelocityRow
            baseVelocity={rowBVelocity}
            direction={-1}
            scrollSensitivity={scrollSensitivity}
          >
            {renderRow(rowBImages, 'Unwind')}
          </VelocityRow>
        )}
      </div>

      {/* Side Ambient Gradient Fade Masks */}
      {showGradients && (
        <>
          <div className={`pointer-events-none absolute inset-y-0 left-0 w-24 ${leftGradientClass} z-20`} />
          <div className={`pointer-events-none absolute inset-y-0 right-0 w-24 ${rightGradientClass} z-20`} />
        </>
      )}

      {/* Fullscreen Modal Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-6 z-50 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh] overflow-hidden"
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title || selectedImage.alt || 'Fullscreen photo'}
                className="w-full h-full object-contain rounded-none border border-[#c59b27]/40 shadow-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-black/80 hover:bg-[#c59b27] hover:text-black px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#c59b27] transition-all"
              >
                Close ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
