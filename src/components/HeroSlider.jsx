import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/assets';
import { HERO_SLIDES } from '../data/siteData';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  const slideCount = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (slideCount <= 1) return undefined;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, slideCount]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1f1e] focus:outline-none sm:aspect-[19/9] lg:aspect-auto lg:h-screen lg:h-dvh lg:min-h-[520px]"
    >
      {/* Slides Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== activeIndex}
            className="relative h-full w-full shrink-0"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="size-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/15" />
          </div>
        ))}
      </div>

      {/* Previous Button */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 size-8 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:size-10 lg:left-8 lg:size-11"
      >
        <img
          src={ASSETS.heroArrowLeft}
          alt=""
          aria-hidden="true"
          className="size-full object-contain"
        />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 size-8 -translate-y-1/2 cursor-pointer rounded-full transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:size-10 lg:right-8 lg:size-11"
      >
        <span className="block size-full rotate-180 -scale-y-100">
          <img
            src={ASSETS.heroArrowRight}
            alt=""
            aria-hidden="true"
            className="size-full object-contain"
          />
        </span>
      </button>

      {/* Bottom Slide Indicator Bars */}
      <div
        role="tablist"
        aria-label="Choose hero slide"
        className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-5 lg:bottom-7"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${index + 1}: ${slide.badge}`}
              onClick={() => goToSlide(index)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${isActive ? 'w-10 bg-[#1d6e6a] ring-1 ring-white/80' : 'w-7 bg-white/75 hover:bg-white'
                }`}
            />
          );
        })}
      </div>
    </section>
  );
}
