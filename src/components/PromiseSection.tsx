import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES, TESTIMONIALS } from '../data/catalog';
import { Reveal } from './Reveal';

interface PromiseSectionProps {
  totalSkus: number;
  totalUnitsInYard: number;
  onViewFactsheet: () => void;
}

export function PromiseSection({
  totalSkus,
  totalUnitsInYard,
  onViewFactsheet,
}: PromiseSectionProps) {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const current = TESTIMONIALS[testimonialIndex];

  const handlePrev = () => {
    setTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setTestimonialIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const stats = [
    { value: '2021', label: 'Year Established' },
    { value: String(totalSkus), label: 'Precast Product Lines' },
    { value: totalUnitsInYard.toLocaleString('en-IN'), label: 'Units Ready in Yard' },
    { value: '5', label: 'Core Categories' },
  ];

  return (
    <section
      id="about"
      aria-label="About Shri Shyam Precast Boundry Wall and company figures"
      className="scroll-mt-20 md:scroll-mt-24 bg-[#F7F7F7]"
    >
      {/* Split 2-Column About Block (Sphere Constructions Architecture) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <Reveal className="flex justify-end px-5 sm:px-8 lg:px-14 py-14 md:py-20">
          <div className="w-full max-w-[540px]">
            <h2 className="font-display text-[30px] md:text-[38px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B]">
              About
            </h2>
            <span className="section-bar mt-3.5" aria-hidden="true" />

            <p className="mt-7 text-[15px] leading-[1.78] text-[#3B4956]">
              Shri Shyam Precast Boundry Wall manufactures high-density Readymade Compound Walls,
              Concrete Wall Slabs, Cement Pillars, Fencing Poles, and turnkey civil boundary works
              from our production unit in Village Sancholi, Sohna, Gurugram. Every panel is
              vibrated in precision steel molds and water-cured in dedicated curing beds for
              long-term weather resistance and rapid site erection.
            </p>

            <div className="mt-6 pt-5 border-t border-[#DCE1E6] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#556270]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Manufacturer &amp; Works Contract</span>
                <span aria-hidden="true">&middot;</span>
                <span className="font-mono text-[12.5px] font-medium text-[#1E2D3B]">
                  GST: 06LSTPS7517Q1Z9
                </span>
              </div>
              <button
                type="button"
                onClick={onViewFactsheet}
                className="font-display text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] underline decoration-[#EDCD1F] decoration-2 underline-offset-4 hover:text-[#2A3E50] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Statutory Factsheet
              </button>
            </div>

            {/* Integrated Client Testimonial Block */}
            <div className="mt-8 bg-white border border-[#E2E6EA] p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-display text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#1E2D3B]">
                  Client Feedback
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-8 h-8 inline-flex items-center justify-center text-[#1E2D3B] hover:bg-[#F1F3F5] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-8 h-8 inline-flex items-center justify-center text-[#1E2D3B] hover:bg-[#F1F3F5] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <blockquote className="text-[14px] leading-[1.68] text-[#4A5865]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-[12.5px] font-semibold text-[#1E2D3B]">
                {current.author}{' '}
                <span className="font-normal text-[#61707E]">&middot; {current.organization}</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right Edge-to-Edge Real Stockyard Curing Rows Photo */}
        <div className="relative min-h-[340px] lg:min-h-[520px] bg-[#DDE2E7] overflow-hidden">
          <img
            src={IMAGES.albumStock}
            alt="Long curing rows of slotted RCC cement boundary pillars at Shri Shyam Precast Boundry Wall Sohna yard"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:h-full"
          />
        </div>
      </div>

      {/* Signature Full-Width Sphere Constructions Yellow Impact Band */}
      <div className="bg-[#EDCD1F] text-[#1E2D3B]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 md:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#1E2D3B]/20">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center text-center py-4 lg:py-2 px-4"
              >
                <span className="font-display font-extrabold tabular-nums text-[34px] md:text-[44px] leading-none text-[#1E2D3B]">
                  {stat.value}
                </span>
                <span className="mt-2 font-display text-[12px] md:text-[13px] font-bold tracking-[0.06em] uppercase text-[#1E2D3B]/85">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
