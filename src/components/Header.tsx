import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavSection = 'home' | 'services' | 'inventory' | 'projects' | 'contact';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenQuote: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeSection, onNavigate, onOpenQuote }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#1E2D3B] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_20px_rgba(15,24,33,0.35)]' : ''
      }`}
    >
      <div className="w-full h-16 md:h-[82px] flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Signature Flush-Left Yellow Brand Block */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="h-full bg-[#EDCD1F] hover:bg-[#E4C51A] px-4 sm:px-7 md:px-9 inline-flex items-center gap-3 text-[#1E2D3B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#1E2D3B]"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <polygon
              points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M5 10.5L18 18L31 10.5M18 18V33"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 6.8L24.5 14.3M5 18L18 25.5L31 18"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeOpacity="0.9"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-[15px] sm:text-[16px] md:text-[17px] font-bold tracking-[0.06em] uppercase text-[#1E2D3B]">
            Shri Shyam Precast
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 ml-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`font-display text-[12px] tracking-[0.13em] uppercase py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EDCD1F] ${
                  isActive
                    ? 'text-[#EDCD1F] font-semibold border-[#EDCD1F]'
                    : 'text-[#E3E9EF] font-medium border-transparent hover:text-[#EDCD1F]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 pr-4 sm:pr-6 lg:pr-10 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 font-display text-[11px] font-bold tracking-[0.12em] uppercase text-[#EDCD1F] hover:text-[#1E2D3B] border border-[#EDCD1F] hover:bg-[#EDCD1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDCD1F]"
          >
            Get Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-[#2A3E50] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#15212C] border-t border-[#2A3E50] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-3 py-3 font-display text-[12.5px] tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#1E2D3B] text-[#EDCD1F] font-bold'
                      : 'text-[#DCE3EA] hover:bg-[#1E2D3B] hover:text-[#EDCD1F]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="mt-3 w-full py-3 px-4 font-display text-[12px] font-bold tracking-[0.12em] uppercase bg-[#EDCD1F] text-[#1E2D3B] hover:bg-[#D9BA14] transition-colors cursor-pointer"
            >
              Get Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
