import { useState } from 'react';
import { Check, Printer, Share2 } from 'lucide-react';

export function FooterBar() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="bg-[#1E2D3B] border-t border-[#2A3E50] text-[#B8C4CF]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display text-[11px] tracking-[0.09em] uppercase text-center sm:text-left text-[#C5D0DA]">
          &copy; 2026 Shri Shyam Precast Boundry Wall &middot; Sohna, Gurugram. All Rights Reserved.
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy business profile link"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em] bg-[#283B4D] hover:bg-[#EDCD1F] text-white hover:text-[#1E2D3B] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Link Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                Share Profile
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print catalog and factsheet"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.08em] bg-[#283B4D] hover:bg-[#EDCD1F] text-white hover:text-[#1E2D3B] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Print Sheet
          </button>
        </div>
      </div>
    </footer>
  );
}
