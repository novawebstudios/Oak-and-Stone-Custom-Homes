import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselSlide {
  image: string;
  alt?: string;
  title?: string;
  location?: string;
  cardBg?: string;
}

export interface InfiniteCarouselProps {
  slides?: CarouselSlide[];
  isInfinity?: boolean;
  autoplay?: boolean;
  delay?: number; // seconds
  cardWidth?: number;
  cardHeight?: number;
  cardMargin?: number;
  visibleAmount?: number;
  imageFit?: 'cover' | 'contain' | 'fill';
  cardRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'none';
  showBar?: boolean;
  ariaLabel?: string;
}

const ANIMATION_DURATION = 500;

export default function InfiniteCarousel({
  slides = [],
  isInfinity = true,
  autoplay = true,
  delay = 4,
  cardWidth = 380,
  cardHeight = 480,
  cardMargin = 28,
  visibleAmount = 4,
  imageFit = 'cover',
  cardRadius = 12,
  borderWidth = 1,
  borderColor = 'rgba(197, 155, 39, 0.4)',
  borderStyle = 'solid',
  showBar = false,
  ariaLabel = 'Oak & Stone Gallery Carousel',
}: InfiniteCarouselProps) {
  const rawSlides = Array.isArray(slides) ? slides : [];
  const slideCount = rawSlides.length;
  const effectiveBuffer = Math.min(Math.max(1, visibleAmount), Math.max(1, slideCount));

  const [nowIndex, setNowIndex] = useState(isInfinity ? effectiveBuffer : 0);
  const [isAnimate, setIsAnimate] = useState(true);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [dataArray, setDataArray] = useState<Array<CarouselSlide & { uniqueId: string }>>([]);
  const [liveDiffX, setLiveDiffX] = useState(0);

  const isMountedRef = useRef(true);
  const isSnappingRef = useRef(false);
  const startXRef = useRef(0);
  const diffXRef = useRef(0);
  const nowIndexRef = useRef(nowIndex);
  const isMouseDownRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (autoplayTimerRef.current !== null) {
        clearTimeout(autoplayTimerRef.current);
        autoplayTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    nowIndexRef.current = nowIndex;
  }, [nowIndex]);

  // Build looping array for seamless infinite scrolling
  useEffect(() => {
    if (!isInfinity || slideCount === 0) {
      setDataArray(rawSlides.map((item, idx) => ({ ...item, uniqueId: `slide-${idx}` })));
      setNowIndex(0);
      return;
    }
    const behindData = rawSlides.slice(0, effectiveBuffer);
    const beforeData = rawSlides.slice(-effectiveBuffer);
    const combined = [...beforeData, ...rawSlides, ...behindData].map((item, index) => ({
      ...item,
      uniqueId: `slide-${index}`,
    }));
    setDataArray(combined);
    setNowIndex(effectiveBuffer);
  }, [slides, isInfinity, effectiveBuffer, slideCount]);

  const changeImagePosition = useCallback(
    (step: number) => {
      if (!dataArray || dataArray.length === 0 || isSnappingRef.current) return;
      setNowIndex((prev) => {
        if (isInfinity) return prev + step;
        return Math.max(0, Math.min(dataArray.length - 1, prev + step));
      });
      setIsAnimate(true);
    },
    [dataArray, isInfinity]
  );

  const resetAutoplay = useCallback(() => {
    if (autoplayTimerRef.current !== null) {
      clearTimeout(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
    if (!autoplay || dataArray.length <= 1) return;
    autoplayTimerRef.current = setTimeout(() => {
      autoplayTimerRef.current = null;
      if (!isMountedRef.current) return;
      if (!isMouseDownRef.current && !isSnappingRef.current) {
        changeImagePosition(1);
      }
      if (isMountedRef.current) {
        resetAutoplay();
      }
    }, Math.max(delay, 1) * 1000);
  }, [autoplay, delay, dataArray.length, changeImagePosition]);

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoplayTimerRef.current !== null) {
        clearTimeout(autoplayTimerRef.current);
        autoplayTimerRef.current = null;
      }
    };
  }, [resetAutoplay]);

  // Boundary snapping logic for infinite loop
  useEffect(() => {
    if (!isInfinity || slideCount === 0 || !isAnimate) return;
    const firstRealIndex = effectiveBuffer;
    const lastRealIndex = effectiveBuffer + slideCount - 1;
    let snapTimer: NodeJS.Timeout | null = null;

    if (nowIndex > lastRealIndex) {
      isSnappingRef.current = true;
      snapTimer = setTimeout(() => {
        if (!isMountedRef.current) return;
        setIsAnimate(false);
        setNowIndex(firstRealIndex);
        requestAnimationFrame(() => {
          if (!isMountedRef.current) return;
          isSnappingRef.current = false;
          setIsAnimate(true);
        });
      }, ANIMATION_DURATION);
    } else if (nowIndex < firstRealIndex) {
      isSnappingRef.current = true;
      snapTimer = setTimeout(() => {
        if (!isMountedRef.current) return;
        setIsAnimate(false);
        setNowIndex(lastRealIndex);
        requestAnimationFrame(() => {
          if (!isMountedRef.current) return;
          isSnappingRef.current = false;
          setIsAnimate(true);
        });
      }, ANIMATION_DURATION);
    }

    return () => {
      if (snapTimer !== null) clearTimeout(snapTimer);
    };
  }, [nowIndex, isInfinity, slideCount, effectiveBuffer, isAnimate]);

  const computedLeftNumeric = () => {
    const leftSpan = -nowIndex * cardWidth;
    let marginSpan = cardMargin * (nowIndex - 1) + cardMargin;
    return leftSpan - marginSpan;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSnappingRef.current) return;
    isMouseDownRef.current = true;
    activePointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    diffXRef.current = 0;
    setIsMouseDown(true);
    setLiveDiffX(0);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current) return;
    const currentDiff = startXRef.current - e.clientX;
    const spanDistance = cardWidth + cardMargin;
    if (Math.abs(currentDiff) > spanDistance) return;
    diffXRef.current = currentDiff;
    setLiveDiffX(currentDiff);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current) return;
    isMouseDownRef.current = false;
    if (activePointerIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(activePointerIdRef.current);
      } catch (_) {}
      activePointerIdRef.current = null;
    }
    const maxDiffX = Math.min(cardWidth * 0.35, 140);
    const currentDiff = diffXRef.current;
    let nextIndex = nowIndexRef.current;
    if (currentDiff > maxDiffX) {
      nextIndex = nowIndexRef.current + 1;
    } else if (currentDiff < -maxDiffX) {
      nextIndex = nowIndexRef.current - 1;
    }
    if (!isInfinity) {
      nextIndex = Math.max(0, Math.min(dataArray.length - 1, nextIndex));
    }
    setIsMouseDown(false);
    setIsAnimate(true);
    setNowIndex(nextIndex);
    setLiveDiffX(0);
    startXRef.current = 0;
    diffXRef.current = 0;
    resetAutoplay();
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current) return;
    isMouseDownRef.current = false;
    if (activePointerIdRef.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(activePointerIdRef.current);
      } catch (_) {}
      activePointerIdRef.current = null;
    }
    setIsMouseDown(false);
    setIsAnimate(true);
    setLiveDiffX(0);
    startXRef.current = 0;
    diffXRef.current = 0;
    resetAutoplay();
  };

  const computedMovingStyle = (index: number) => {
    const styles = { translateX: 0, translateZ: 0, opacityStyle: 1 };
    const activeDiff = liveDiffX;
    const currentMovingStatus = -activeDiff < 0 ? -1 : 1;

    if (!isMouseDown && nowIndex <= index) return styles;
    if (!isMouseDown && nowIndex > index) {
      return { translateX: 0, translateZ: -cardWidth, opacityStyle: 0 };
    }

    if (currentMovingStatus === 1) {
      if (nowIndex - 1 === index) {
        const z = -cardWidth + -activeDiff;
        styles.translateZ = z > 0 ? 0 : z;
        styles.opacityStyle = Math.max(0, Math.min(1, -activeDiff / cardWidth));
      } else if (nowIndex > index) {
        styles.translateZ = -cardWidth;
        styles.opacityStyle = 0;
      }
    } else if (currentMovingStatus === -1) {
      if (nowIndex === index) {
        styles.translateZ = -activeDiff;
        styles.opacityStyle = Math.max(0, Math.min(1, 1 - Math.abs(activeDiff / cardWidth)));
      } else if (nowIndex > index) {
        styles.translateZ = -cardWidth;
        styles.opacityStyle = 0;
      }
    }
    styles.translateX = -activeDiff;
    return styles;
  };

  const carouselTranslateXNum = computedLeftNumeric();
  const showControls = dataArray.length > 1;

  return (
    <section
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className="w-full relative bg-transparent select-none overflow-hidden py-6 flex flex-col justify-center items-center"
    >
      <div className="w-full whitespace-nowrap relative touch-pan-y">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{
            position: 'relative',
            perspective: '600px',
            cursor: isMouseDown ? 'grabbing' : 'grab',
            touchAction: 'pan-y',
          }}
        >
          {dataArray.map((item, index) => {
            const { translateX, translateZ, opacityStyle } = computedMovingStyle(index);
            const finalTranslateX = carouselTranslateXNum + translateX;
            const realSlideIndex = isInfinity
              ? ((index - effectiveBuffer) % slideCount + slideCount) % slideCount + 1
              : index + 1;

            return (
              <div
                key={item.uniqueId || `static-slide-${index}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${realSlideIndex} of ${slideCount}`}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  marginRight: `${cardMargin}px`,
                  display: 'inline-block',
                  padding: 0,
                  boxSizing: 'border-box',
                  borderRadius: `${cardRadius}px`,
                  backgroundColor: item.cardBg || '#0f0f0f',
                  borderWidth: `${borderWidth}px`,
                  borderStyle,
                  borderColor,
                  transform: `translateX(${finalTranslateX}px) translateZ(${translateZ}px)`,
                  opacity: opacityStyle,
                  transition: isAnimate
                    ? `transform ${ANIMATION_DURATION}ms ease, opacity ${ANIMATION_DURATION}ms ease`
                    : 'none',
                  overflow: 'hidden',
                  verticalAlign: 'top',
                }}
                className="relative group shadow-2xl border border-[#c59b27]/30 hover:border-[#c59b27] transition-all"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.alt || `Slide ${realSlideIndex}`}
                    draggable={false}
                    className="w-full h-full object-cover block pointer-events-none transition-transform duration-700 group-hover:scale-105"
                    style={{ objectFit: imageFit }}
                  />
                )}

                {/* Glassmorphic Overlay Tag with Title & Location */}
                {(item.title || item.location) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
                    {item.title && (
                      <h4 className="text-white font-serif text-xl font-bold mb-1 drop-shadow-md">
                        {item.title}
                      </h4>
                    )}
                    {item.location && (
                      <p className="text-[#c59b27] font-sans text-xs font-bold uppercase tracking-wider">
                        {item.location}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom perspective track indicator lines */}
        {showBar && (
          <div className="inline-flex perspective-[600px] mt-6">
            {rawSlides.map((_, index) => {
              const activeTargetIndex = isInfinity ? index + effectiveBuffer : index;
              const { translateX, translateZ, opacityStyle } = computedMovingStyle(activeTargetIndex);
              const finalTranslateX = carouselTranslateXNum + translateX;
              return (
                <div
                  key={`bar-${index}`}
                  style={{
                    width: `${cardWidth}px`,
                    marginRight: `${cardMargin}px`,
                    borderBottom: '2px solid rgba(197, 155, 39, 0.6)',
                    paddingBottom: '8px',
                    transform: `translateX(${finalTranslateX}px) translateZ(${(translateZ * 2) / 3}px)`,
                    opacity: opacityStyle,
                    transition: isAnimate ? `${ANIMATION_DURATION}ms ease` : 'none',
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Carousel Navigation Buttons */}
      {showControls && (
        <>
          <button
            onClick={() => changeImagePosition(-1)}
            aria-label="Previous slide"
            className="w-12 h-12 rounded-full border-2 border-[#c59b27] bg-black/80 text-white hover:bg-[#c59b27] hover:text-black transition-all flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 shadow-2xl shadow-black"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => changeImagePosition(1)}
            aria-label="Next slide"
            className="w-12 h-12 rounded-full border-2 border-[#c59b27] bg-black/80 text-white hover:bg-[#c59b27] hover:text-black transition-all flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 shadow-2xl shadow-black"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
    </section>
  );
}
