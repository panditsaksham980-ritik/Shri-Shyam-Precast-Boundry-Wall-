import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { Reveal } from './Reveal';

interface HeroStageProps {
  onScrollToServices: () => void;
  onExploreProducts: () => void;
  onOpenInventory: () => void;
}

export function HeroStage({
  onScrollToServices,
  onExploreProducts,
  onOpenInventory,
}: HeroStageProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Shri Shyam Precast Boundry Wall hero showcase"
      className="relative w-full min-h-[560px] lg:min-h-[calc(100vh-82px)] max-h-[820px] flex flex-col justify-between overflow-hidden bg-[#1E2D3B]"
    >
      {/* Full-Bleed Real Sohna Precast Yard Photograph */}
      {!imgError ? (
        <img
          src={IMAGES.albumExterior}
          alt="Shri Shyam Precast Boundry Wall manufacturing yard and readymade RCC compound walls in Sohna, Gurugram"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B5876] to-[#1E2D3B]" />
      )}

      {/* Measured Architectural Blue-Slate Scrim matching Sphere Constructions sky-to-site mood */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#255270]/82 via-[#1E3B50]/58 to-[#15212C]/82"
      />

      {/* Centered Bold Display Headline & Downward Scroll Cue positioned cleanly in the open sky */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start text-center px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10">
        <Reveal immediate className="max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="font-display font-extrabold uppercase text-white text-[clamp(1.65rem,4.1vw,3.55rem)] leading-[1.18] tracking-[0.035em] sm:tracking-[0.06em] text-balance drop-shadow-[0_2px_14px_rgba(15,24,33,0.45)]">
            Leaders in Quality
            <br />
            Precast Walls and
            <br />
            Infrastructure
          </h1>

          <button
            type="button"
            onClick={onScrollToServices}
            aria-label="Scroll down to precast services"
            className="mt-6 md:mt-8 w-14 h-14 inline-flex items-center justify-center text-white hover:text-[#EDCD1F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EDCD1F]"
          >
            <ChevronDown className="w-11 h-11 stroke-[1.75] hero-chevron-float" aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      {/* Bottom Trust Context & Primary Action Strip */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#15212C]/65 backdrop-blur-[2px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-[#E4ECF3] tracking-[0.02em] text-center sm:text-left">
            Shri Shyam Precast Boundry Wall &middot; Sohna, Gurugram &middot; GST Verified &middot;
            5+ Years Experience
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onExploreProducts}
              className="btn-yellow px-5 py-2.5 font-display text-[11.5px] font-bold tracking-[0.11em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Products
            </button>
            <button
              type="button"
              onClick={onOpenInventory}
              className="px-4 py-2.5 font-display text-[11.5px] font-semibold tracking-[0.1em] uppercase text-white hover:text-[#EDCD1F] border border-white/40 hover:border-[#EDCD1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDCD1F]"
            >
              Yard Inventory
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
