import { type FormEvent, useState } from 'react';
import { IMAGES, type InventoryItem, type QuoteSubmission } from '../data/catalog';
import { validateQuoteRequest } from '../utils/inventory';

interface PreFooterSectionProps {
  items: InventoryItem[];
  quotes: QuoteSubmission[];
  onSubmitQuote: (payload: {
    productName: string;
    mobileNumber: string;
    areaSqFt: string;
  }) => QuoteSubmission;
  onViewFactsheet: () => void;
}

export function PreFooterSection({
  items,
  quotes,
  onSubmitQuote,
  onViewFactsheet,
}: PreFooterSectionProps) {
  const [productName, setProductName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [areaSqFt, setAreaSqFt] = useState('');
  const [errors, setErrors] = useState<{ productName?: string; mobileNumber?: string }>({});
  const [lastConfirmed, setLastConfirmed] = useState<QuoteSubmission | null>(null);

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
    setLastConfirmed(saved);
    setProductName('');
    setMobileNumber('');
    setAreaSqFt('');
  };

  return (
    <section
      id="contact"
      aria-label="Contact details and quote request"
      className="scroll-mt-20 md:scroll-mt-24 bg-[#F7F7F7] py-16 md:py-22"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-[30px] md:text-[38px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B]">
            Contact
          </h2>
          <span className="section-bar mx-auto mt-3.5" aria-hidden="true" />
          <p className="mt-5 text-[15px] text-[#556270]">
            Direct factory dispatch from Sohna, Gurugram for residential plots, warehouses,
            agricultural boundaries, and turnkey works contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Inquiries Form */}
          <div className="lg:col-span-6 bg-white border border-[#E4E7EB] p-6 sm:p-8">
            <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.06em] text-[#1E2D3B]">
              Inquiries &amp; Price Quotes
            </h3>
            <p className="text-[13.5px] text-[#556270] mt-1.5 mb-6">
              Submit your boundary wall requirement and our Sohna team will respond with factory
              rates.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="footer-quote-product"
                  className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                >
                  I want quotes for *
                </label>
                <input
                  id="footer-quote-product"
                  list="precast-product-suggestions"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. 8 Feet RCC Readymade Compound Wall"
                  aria-invalid={Boolean(errors.productName)}
                  className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] placeholder:text-[#7E8C99] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                />
                <datalist id="precast-product-suggestions">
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

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="footer-quote-mobile"
                    className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                  >
                    Mobile Number (+91) *
                  </label>
                  <input
                    id="footer-quote-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="10-digit mobile"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    className="w-full px-3.5 py-2.5 text-[13.5px] font-mono tabular-nums bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] placeholder:font-sans placeholder:text-[#7E8C99] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label
                    htmlFor="footer-quote-area"
                    className="block font-display text-[11px] font-bold uppercase tracking-[0.09em] text-[#1E2D3B] mb-1.5"
                  >
                    Est. Area / Qty
                  </label>
                  <input
                    id="footer-quote-area"
                    type="text"
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(e.target.value)}
                    placeholder="e.g. 800 sq ft"
                    className="w-full px-3.5 py-2.5 text-[13.5px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] placeholder:text-[#7E8C99] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
                  />
                </div>
              </div>
              {errors.mobileNumber && (
                <p role="alert" className="text-[12px] text-[#A62C2B]">
                  {errors.mobileNumber}
                </p>
              )}

              <button
                type="submit"
                className="w-full btn-navy py-3 px-5 font-display text-[12px] font-bold tracking-[0.11em] uppercase cursor-pointer"
              >
                Submit Requirement
              </button>

              {lastConfirmed && (
                <div
                  role="status"
                  className="bg-[#FDF8DC] border border-[#EDCD1F] px-4 py-3 text-[13px] text-[#1E2D3B]"
                >
                  Requirement logged (<span className="font-mono font-medium">{lastConfirmed.referenceCode}</span>
                  ) for <strong>{lastConfirmed.productName}</strong>. Our Sohna team will contact
                  +91 {lastConfirmed.mobileNumber}.
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Head Office Details + Real Roadside Signboard Photo */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E4E7EB] p-6 sm:p-8">
              <h3 className="font-display text-[17px] font-bold uppercase tracking-[0.06em] text-[#1E2D3B] mb-4">
                Sohna Head Office &amp; Yard
              </h3>
              <dl className="space-y-3 text-[14px] leading-[1.65] text-[#3B4956]">
                <div>
                  <dt className="inline font-display font-bold text-[#1E2D3B] uppercase text-[11px] tracking-[0.09em]">
                    Address:{' '}
                  </dt>
                  <dd className="inline">
                    Opp. Govt. School, Vill. Sancholi, Palwal Sohna Road, Sohna, Gurugram, Haryana
                    - 122103
                  </dd>
                </div>
                <div>
                  <dt className="inline font-display font-bold text-[#1E2D3B] uppercase text-[11px] tracking-[0.09em]">
                    Phone:{' '}
                  </dt>
                  <dd className="inline font-mono text-[13.5px] font-medium text-[#1E2D3B]">
                    <a href="tel:+918607194114" className="hover:underline">
                      +91 8607194114
                    </a>{' '}
                    &middot;{' '}
                    <a href="tel:+917015505830" className="hover:underline">
                      +91 7015505830
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline font-display font-bold text-[#1E2D3B] uppercase text-[11px] tracking-[0.09em]">
                    Leadership:{' '}
                  </dt>
                  <dd className="inline">Jitendra (CEO) &middot; Satyawati (Proprietor)</dd>
                </div>
                <div>
                  <dt className="inline font-display font-bold text-[#1E2D3B] uppercase text-[11px] tracking-[0.09em]">
                    GSTIN:{' '}
                  </dt>
                  <dd className="inline font-mono text-[13px] text-[#1E2D3B]">06LSTPS7517Q1Z9</dd>
                </div>
                <div>
                  <dt className="inline font-display font-bold text-[#1E2D3B] uppercase text-[11px] tracking-[0.09em]">
                    Yard Hours:{' '}
                  </dt>
                  <dd className="inline">Mon &ndash; Sat, 8:00 AM &ndash; 7:00 PM IST</dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-[#E4E7EB] flex items-center justify-between text-[12.5px] text-[#61707E]">
                <span>Logged Inquiries: {quotes.length}</span>
                <button
                  type="button"
                  onClick={onViewFactsheet}
                  className="font-display text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] underline decoration-[#EDCD1F] decoration-2 underline-offset-4 hover:text-[#2A3E50] cursor-pointer"
                >
                  View Company Factsheet
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#E4E7EB] overflow-hidden">
              <div className="aspect-[16/8] w-full overflow-hidden bg-[#DDE2E7]">
                <img
                  src={IMAGES.albumSignboard}
                  alt="Shri Shyam Precast Boundry Wall roadside signboard at Village Sancholi, Sohna"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="px-5 py-3 bg-[#1E2D3B] text-white flex items-center justify-between gap-2 text-[12px]">
                <span className="font-display font-semibold uppercase tracking-[0.07em] text-[#EDCD1F]">
                  Vill. Sancholi Yard Signboard
                </span>
                <span className="text-[#C8D3DD]">Palwal Sohna Road, Sohna-122103</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
