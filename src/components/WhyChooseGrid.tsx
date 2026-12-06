import { useState } from 'react';
import { IMAGES, type ProductCategory } from '../data/catalog';
import { Reveal } from './Reveal';

interface WhyChooseGridProps {
  categoryCounts: Record<ProductCategory, number>;
  onSelectCategory: (category: ProductCategory) => void;
  onViewFacilities: () => void;
}

interface ServiceCardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  buttonLabel: string;
  onClick: () => void;
}

export function WhyChooseGrid({
  categoryCounts,
  onSelectCategory,
  onViewFacilities,
}: WhyChooseGridProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const cards: ServiceCardItem[] = [
    {
      id: 'compound-wall',
      title: 'Readymade Compound Wall',
      subtitle: `${categoryCounts['Readymade Compound Wall']} products available`,
      description:
        'Reinforced 4 ft to 8 ft RCC boundary walls in stone, brick, wavy, and sunburst finishes engineered for rapid perimeter installation.',
      image: IMAGES.wall8ft,
      alt: '8-foot readymade RCC compound wall manufactured by Shri Shyam Precast Boundry Wall',
      buttonLabel: 'View Products',
      onClick: () => onSelectCategory('Readymade Compound Wall'),
    },
    {
      id: 'wall-slabs',
      title: 'Concrete Wall Slabs',
      subtitle: `${categoryCounts['Concrete Wall Slab']} products available`,
      description:
        'Vibrated M30 concrete slabs in abstract, plain, and scalloped wave profiles water-cured at our Sancholi plant for crisp interlocking fit.',
      image: IMAGES.slab5ftPlain,
      alt: 'Stacked precast concrete wall slabs cured at Shri Shyam Precast Sohna yard',
      buttonLabel: 'View Slabs',
      onClick: () => onSelectCategory('Concrete Wall Slab'),
    },
    {
      id: 'pillars-poles',
      title: 'Cement Pillars & Poles',
      subtitle: `${
        categoryCounts['Cement Pillar'] + categoryCounts['Fencing Pole']
      } product lines ready`,
      description:
        'Heavy-duty slotted H-column cement boundary pillars and pre-drilled RCC wire fencing poles ready for direct factory dispatch.',
      image: IMAGES.cementPillar,
      alt: 'Slotted H-column precast cement boundary pillars ready for dispatch',
      buttonLabel: 'View Pillars',
      onClick: () => onSelectCategory('Cement Pillar'),
    },
    {
      id: 'manufacturing-works',
      title: 'Turnkey Erection Works',
      subtitle: `${categoryCounts['Construction Service']} contract services`,
      description:
        'Complete supply-and-erection civil boundary contracts executed by our dedicated Sohna field crew across Gurugram, Palwal, and NCR.',
      image: IMAGES.albumTeam,
      alt: 'Shri Shyam Precast on-site installation team erecting precast pillars and boundary slabs',
      buttonLabel: 'View Projects',
      onClick: onViewFacilities,
    },
  ];

  return (
    <section
      id="services"
      aria-label="Precast concrete services and product lines"
      className="scroll-mt-20 md:scroll-mt-24 bg-white py-16 md:py-22 border-b border-[#E4E7EB]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[30px] md:text-[38px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B]">
            Services
          </h2>
          <span className="section-bar mx-auto mt-3.5" aria-hidden="true" />
          <p className="mt-5 text-[15px] leading-[1.65] text-[#556270]">
            Factory-cast precast boundary systems and civil fencing works delivered directly from
            our Sohna manufacturing yard.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 55} className="flex flex-col">
              <article className="group bg-[#F7F7F7] border border-[#E6E9ED] flex flex-col flex-1 overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDE2E7]">
                  {!failedImages[card.id] ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-[#1E2D3B] bg-[#E6EAEE]">
                      {card.title}
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-[15px] font-bold tracking-[0.03em] text-[#1E2D3B] leading-[1.35]">
                    {card.title}
                  </h3>
                  <p className="text-[12.5px] font-medium text-[#61707E] mt-1 mb-3">
                    {card.subtitle}
                  </p>
                  <p className="text-[13.5px] leading-[1.68] text-[#4A5865] mb-6 flex-1">
                    {card.description}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={card.onClick}
                      aria-label={`${card.buttonLabel} for ${card.title}`}
                      className="btn-navy px-4 py-2.5 font-display text-[11px] font-bold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2D3B]"
                    >
                      {card.buttonLabel}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
