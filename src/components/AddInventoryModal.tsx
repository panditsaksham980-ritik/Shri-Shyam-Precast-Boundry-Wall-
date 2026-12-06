import { type FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import {
  CATEGORIES,
  IMAGES,
  type InventoryItem,
  type ProductCategory,
} from '../data/catalog';
import {
  type NewInventoryItemInput,
  validateNewItemInput,
} from '../utils/inventory';

interface AddInventoryModalProps {
  isOpen: boolean;
  existingSkus: string[];
  onClose: () => void;
  onAddItem: (item: InventoryItem) => void;
}

const DEFAULT_FORM: NewInventoryItemInput = {
  sku: '',
  name: '',
  category: 'Readymade Compound Wall',
  dimensions: '',
  grade: 'M30 Prestressed RCC',
  unitPrice: '',
  priceUnit: 'sq ft',
  stockQty: '',
  reorderPoint: '50',
  yardBay: 'Bay A-5',
  description: '',
};

function imageForCategory(category: ProductCategory): string {
  switch (category) {
    case 'Readymade Compound Wall':
      return IMAGES.compoundWall;
    case 'Concrete Wall Slab':
      return IMAGES.wallSlabs;
    case 'Cement Pillar':
    case 'Fencing Pole':
      return IMAGES.cementPillars;
    case 'Construction Service':
      return IMAGES.manufacturingUnit;
  }
}

export function AddInventoryModal({
  isOpen,
  existingSkus,
  onClose,
  onAddItem,
}: AddInventoryModalProps) {
  const [form, setForm] = useState<NewInventoryItemInput>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof NewInventoryItemInput, string>>>({});

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateNewItemInput(form, existingSkus);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const newItem: InventoryItem = {
      id: `custom-${Date.now()}`,
      sku: form.sku.trim().toUpperCase(),
      name: form.name.trim(),
      category: form.category,
      dimensions: form.dimensions.trim(),
      grade: form.grade.trim() || 'M30 RCC',
      unitPrice: Number(form.unitPrice),
      priceUnit: form.priceUnit,
      stockQty: Number(form.stockQty),
      reorderPoint: Number(form.reorderPoint),
      isService: form.category === 'Construction Service',
      yardBay: form.yardBay.trim(),
      description:
        form.description.trim() ||
        'Manufactured and water-cured at Shri Shyam Precast Boundry Wall, Sohna, Gurugram.',
      image: imageForCategory(form.category),
    };

    onAddItem(newItem);
    setForm(DEFAULT_FORM);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-inventory-title"
      className="fixed inset-0 z-50 bg-[#0F1821]/75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#DCE1E6] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1E2D3B] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#EDCD1F]">
          <div>
            <h3
              id="add-inventory-title"
              className="font-display text-[17px] font-bold uppercase tracking-[0.05em]"
            >
              Add Sohna Yard Inventory Item
            </h3>
            <p className="text-[12px] text-[#C5D0DA] mt-0.5">
              Register a new precast wall SKU, slab lot, or pillar batch
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add inventory modal"
            className="w-9 h-9 inline-flex items-center justify-center text-white hover:bg-[#2A3E50] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            <div className="sm:col-span-4">
              <label
                htmlFor="inv-sku"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                SKU Code *
              </label>
              <input
                id="inv-sku"
                type="text"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                placeholder="SSP-CW-950"
                className="w-full px-3 py-2 text-[13px] font-mono bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.sku && (
                <p role="alert" className="text-[11.5px] text-[#A62C2B] mt-1">
                  {errors.sku}
                </p>
              )}
            </div>

            <div className="sm:col-span-8">
              <label
                htmlFor="inv-name"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Product / Service Name *
              </label>
              <input
                id="inv-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. 10 Feet Security Compound Wall"
                className="w-full px-3 py-2 text-[13px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.name && (
                <p role="alert" className="text-[11.5px] text-[#A62C2B] mt-1">
                  {errors.name}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="inv-category"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Category *
              </label>
              <select
                id="inv-category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as ProductCategory })
                }
                className="w-full px-3 py-2 text-[13px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-dimensions"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Dimensions / Spec *
              </label>
              <input
                id="inv-dimensions"
                type="text"
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                placeholder="e.g. 10 ft Height · 60 mm"
                className="w-full px-3 py-2 text-[13px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.dimensions && (
                <p role="alert" className="text-[11.5px] text-[#A62C2B] mt-1">
                  {errors.dimensions}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label
                htmlFor="inv-price"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Rate (INR) *
              </label>
              <input
                id="inv-price"
                type="number"
                min="1"
                value={form.unitPrice}
                onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
                placeholder="95"
                className="w-full px-3 py-2 text-[13px] font-mono tabular-nums bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.unitPrice && (
                <p role="alert" className="text-[11px] text-[#A62C2B] mt-1">
                  {errors.unitPrice}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-unit"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Unit
              </label>
              <select
                id="inv-unit"
                value={form.priceUnit}
                onChange={(e) =>
                  setForm({
                    ...form,
                    priceUnit: e.target.value as 'sq ft' | 'piece' | 'running ft',
                  })
                }
                className="w-full px-3 py-2 text-[13px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              >
                <option value="sq ft">sq ft</option>
                <option value="piece">piece</option>
                <option value="running ft">running ft</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="inv-stock"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Yard Stock *
              </label>
              <input
                id="inv-stock"
                type="number"
                min="0"
                value={form.stockQty}
                onChange={(e) => setForm({ ...form, stockQty: e.target.value })}
                placeholder="150"
                className="w-full px-3 py-2 text-[13px] font-mono tabular-nums bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.stockQty && (
                <p role="alert" className="text-[11px] text-[#A62C2B] mt-1">
                  {errors.stockQty}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-reorder"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Min Stock *
              </label>
              <input
                id="inv-reorder"
                type="number"
                min="0"
                value={form.reorderPoint}
                onChange={(e) => setForm({ ...form, reorderPoint: e.target.value })}
                className="w-full px-3 py-2 text-[13px] font-mono tabular-nums bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.reorderPoint && (
                <p role="alert" className="text-[11px] text-[#A62C2B] mt-1">
                  {errors.reorderPoint}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="inv-bay"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Yard Bay / Crew *
              </label>
              <input
                id="inv-bay"
                type="text"
                value={form.yardBay}
                onChange={(e) => setForm({ ...form, yardBay: e.target.value })}
                className="w-full px-3 py-2 text-[13px] font-mono bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
              {errors.yardBay && (
                <p role="alert" className="text-[11.5px] text-[#A62C2B] mt-1">
                  {errors.yardBay}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inv-grade"
                className="block font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] mb-1.5"
              >
                Concrete Grade
              </label>
              <input
                id="inv-grade"
                type="text"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="w-full px-3 py-2 text-[13px] bg-[#F7F7F7] border border-[#CFD6DD] text-[#1E2D3B] focus:bg-white focus:outline-none focus:border-[#1E2D3B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E4E7EB]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E2D3B] bg-[#F7F7F7] hover:bg-[#ECEFF2] border border-[#CFD6DD] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-yellow px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.09em] cursor-pointer"
            >
              Save Inventory Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
