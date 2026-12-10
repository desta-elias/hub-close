import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_JACKET_SLIDES,
  PRODUCTS,
  type ClothingSize,
  type Product,
  type ProductColor,
} from '../data/products';
import { ProductImage } from './ProductImage';

interface HeroProps {
  onAddHeroJacket: (
    product: Product,
    size: ClothingSize,
    color: ProductColor
  ) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 270 : -220,
    y: direction > 0 ? 165 : -150,
    scale: direction > 0 ? 0.28 : 0.55,
    opacity: direction > 0 ? 0.75 : 0,
  }),
  center: {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -220 : 270,
    y: direction > 0 ? -160 : 165,
    scale: direction > 0 ? 0.52 : 0.28,
    opacity: 0,
    transition: {
      duration: 0.58,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero({
  onAddHeroJacket,
  wishlistIds,
  onToggleWishlist,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedSize, setSelectedSize] = useState<ClothingSize>('36');

  const activeSlide = HERO_JACKET_SLIDES[activeIndex];
  const nextIndex = (activeIndex + 1) % HERO_JACKET_SLIDES.length;
  const nextSlide = HERO_JACKET_SLIDES[nextIndex];

  const activeProduct =
    PRODUCTS.find((p) => p.id === activeSlide.productId) ?? PRODUCTS[0];
  const isWishlisted = wishlistIds.includes(activeProduct.id);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_JACKET_SLIDES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + HERO_JACKET_SLIDES.length) % HERO_JACKET_SLIDES.length
    );
  };

  const handleJumpTo = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleGetLook = () => {
    onAddHeroJacket(activeProduct, selectedSize, {
      name: activeSlide.colorName,
      hex: activeSlide.accentHex,
    });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden text-white min-h-[640px] lg:min-h-[calc(100vh-4rem)] flex flex-col justify-between"
    >
      {/* Crossfading Color-Morphing Studio Background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: activeSlide.bgGradient }}
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* Main 3-Column Interactive Showcase */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 py-10 lg:py-14 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Controls, Headline, Story, Primary CTA */}
        <div className="lg:col-span-4 flex flex-col items-start space-y-5 order-2 lg:order-1">
          {/* Carousel Arrows */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous jacket colorway"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/10 hover:bg-white hover:text-[#141413] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next jacket colorway"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/10 hover:bg-white hover:text-[#141413] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
            <span className="ml-2 text-[12px] text-white/75 tabular-nums">
              0{activeIndex + 1} / 0{HERO_JACKET_SLIDES.length}
            </span>
          </div>

          <h1 className="text-[clamp(2.35rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.02em] font-semibold text-white [text-wrap:balance]">
            {activeSlide.title}
          </h1>

          <p className="text-[14px] leading-[1.65] text-white/85 max-w-sm">
            {activeSlide.description}
          </p>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={handleGetLook}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-[#141413] text-[13px] font-semibold hover:bg-[#F3F2EF] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get the look</span>
              <ChevronRight className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(activeProduct.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={isWishlisted}
              className="w-11 h-11 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Heart
                className={`w-4 h-4 stroke-[1.75] ${
                  isWishlisted ? 'fill-white text-white' : 'text-white'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Center Stage: Animated Gliding Puffer Jacket */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
            <AnimatePresence mode="popLayout" custom={direction}>
              <motion.div
                key={activeSlide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[88%] h-[88%] radial-jacket-mask overflow-hidden"
                >
                  <ProductImage
                    src={activeSlide.image}
                    alt={`Aero Down Puffer in ${activeSlide.colorName}`}
                    fallbackTitle={activeSlide.colorName}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Tagline */}
          <div className="text-center mt-2 space-y-1">
            <p className="text-[16px] sm:text-[18px] font-medium tracking-[-0.01em] text-white/95">
              {activeSlide.tagline}
            </p>
            <p className="text-[12px] text-white/70">
              {activeSlide.colorName} · {activeSlide.subtitle}
            </p>
          </div>
        </div>

        {/* Right Column: Price, Size Picker, Floating Next-Jacket Preview */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-6 order-3">
          <div className="text-left lg:text-right space-y-5">
            <div>
              <p className="text-3xl sm:text-4xl font-semibold tabular-nums text-white leading-none">
                ${activeSlide.price}
              </p>
              <p className="mt-1 text-xl tabular-nums text-white/55 line-through">
                ${activeSlide.compareAtPrice}
              </p>
            </div>

            <div>
              <p className="text-[12px] text-white/80 mb-2.5">Choose your size:</p>
              <div className="flex items-center gap-2.5 lg:justify-end">
                {activeSlide.sizes.map((size) => {
                  const isActive = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isActive}
                      className={`w-11 h-11 rounded-full text-[13px] font-semibold tabular-nums transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? 'bg-white text-[#141413] shadow-md scale-105'
                          : 'bg-white/15 border border-white/25 text-white hover:bg-white/25'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom-Right Interactive Next-Jacket Preview Thumbnail */}
          <div className="lg:pt-10 flex flex-col items-end">
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Preview next colorway: ${nextSlide.colorName}`}
              className="group relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={nextSlide.id}
                  initial={{ opacity: 0, scale: 0.72, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full radial-jacket-mask overflow-hidden transition-transform duration-200 group-hover:scale-110"
                >
                  <ProductImage
                    src={nextSlide.image}
                    alt={`Next colorway: ${nextSlide.colorName}`}
                    fallbackTitle={nextSlide.colorName}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="sr-only">Next jacket: {nextSlide.colorName}</span>
            </button>
            <span className="text-[11px] text-white/70 mt-1">
              Next · {nextSlide.colorName}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Stage Bar: Colorway Swatch Selector & Scroll Cue */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 pb-6 pt-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5" role="group" aria-label="Jacket colorways">
          {HERO_JACKET_SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleJumpTo(idx)}
                aria-label={`Select ${slide.colorName}`}
                aria-pressed={isSelected}
                className={`w-7 h-7 rounded-full border transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isSelected
                    ? 'border-white scale-115 ring-2 ring-white/40'
                    : 'border-white/40 opacity-75 hover:opacity-100'
                }`}
                style={{ backgroundColor: slide.accentHex }}
              />
            );
          })}
        </div>

        <a
          href="#collection"
          className="text-[12px] font-medium text-white/80 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap"
        >
          Browse all products
        </a>
      </div>
    </section>
  );
}
