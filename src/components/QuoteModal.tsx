import { type FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { type InventoryItem, type QuoteSubmission } from '../data/catalog';
import { validateQuoteRequest } from '../utils/inventory';

interface QuoteModalProps {
  isOpen: boolean;
  initialProduct: string;
  items: InventoryItem[];
  recentQuotes: QuoteSubmission[];
  onClose: () => void;
  onSubmitQuote: (payload: {
    productName: string;
    mobileNumber: string;
    areaSqFt: string;
  }) => QuoteSubmission;
}

export function QuoteModal({
  isOpen,
  initialProduct,
  items,
  recentQuotes,
  onClose,
  onSubmitQuote,
}: QuoteModalProps) {
  const [productName, setProductName] = useState(initialProduct);
  const [mobileNumber, setMobileNumber] = useState('');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [errors, setErrors] = useState<{ productName?: string; mobileNumber?: string }>({});
  const [confirmed, setConfirmed] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProductName(initialProduct);
      setErrors({});
      setConfirmed(null);
    }
  }, [isOpen, initialProduct]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateQuoteRequest({ productName, mobileNumber, areaSqFt });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    const saved = onSubmitQuote({
      productName: productName.trim(),
      mobileNumber: mobileNumber.replace(/[\s-]/g, ''),
      areaSqFt: areaSqFt.trim(),
    });
    setConfirmed(saved);
    setMobileNumber('');
    setAreaSqFt('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 bg-[#0F1821]/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#DCE1E6] max-w-lg w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1E2D3B] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#EDCD1F]">
          <div>
            <h3
              id="quote-modal-title"
              className="font-display text-[17px] font-bold uppercase tracking-[0.05em]"
            >
              Request Factory Price Quote
            </h3>
            <p className="text-[12px] text-[#C5D0DA] mt-0.5">
              Shri Shyam Precast Boundry Wall &middot; Sohna, Gurugram
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote request modal"
            className="w-9 h-9 inline-flex items-center justify-center text-white hover:bg-[#2A3E50] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {confirmed ? (
            <div className="space-y-4">
              <div className="bg-[#FDF8DC] border border-[#EDCD1F] p-4 text-[#1E2D3B]">
                <p className="font-display text-[15px] font-bold uppercase tracking-[0.04em]">
                  Requirement Submitted
                </p>
                <p className="text-[13.5px] mt-1.5">
                  Reference <span className="font-mono font-medium">{confirmed.referenceCode}</span>{' '}
                  has been recorded for <strong>{confirmed.productName}</strong>. Jitendra&rsquo;s
                  dispatch desk will contact you on +91 {confirmed.mobileNumber}.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmed(null)}
                  className="px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] bg-[#F7F7F7] border border-[#CFD6DD] cursor-pointer"
                >
                  New Inquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-navy px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.09em] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="modal-quote-product"
                  className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                >
                  I want quotes for *
                </label>
                <input
                  id="modal-quote-product"
                  list="modal-product-list"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Enter product or service name"
                  className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                />
                <datalist id="modal-product-list">
                  {items.map((item) => (
                    <option key={item.id} value={item.name} />
                  ))}
                </datalist>
                {errors.productName && (
                  <p role="alert" className="text-[12px] text-[#A62C2B] mt-1">
                    {errors.productName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-quote-mobile"
                    className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                  >
                    Mobile Number (+91) *
                  </label>
                  <input
                    id="modal-quote-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="e.g. 9810123456"
                    className="w-full px-3.5 py-2.5 text-[13.5px] font-mono tabular-nums bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] placeholder:font-sans focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                  />
                  {errors.mobileNumber && (
                    <p role="alert" className="text-[12px] text-[#A62C2B] mt-1">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="modal-quote-area"
                    className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                  >
                    Boundary Length / Area
                  </label>
                  <input
                    id="modal-quote-area"
                    type="text"
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(e.target.value)}
                    placeholder="e.g. 1,200 sq ft or 60 pillars"
                    className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] bg-[#F7F7F7] hover:bg-[#ECEFF2] border border-[#CFD6DD] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-yellow px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer"
                >
                  Submit Requirement
                </button>
              </div>
            </form>
          )}

          {recentQuotes.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#E4E7EB]">
              <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#61707E] mb-2">
                Recent Session Inquiries ({recentQuotes.length})
              </p>
              <ul className="space-y-1.5 max-h-28 overflow-y-auto text-[12px] text-[#4A5865]">
                {recentQuotes.slice(0, 4).map((q) => (
                  <li key={q.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">
                      <span className="font-mono text-[#1E2D3B]">{q.referenceCode}</span> &middot;{' '}
                      {q.productName}
                    </span>
                    <span className="font-mono tabular-nums text-[#61707E] shrink-0">
                      +91 {q.mobileNumber}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
