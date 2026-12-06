import { CATEGORIES, type InventoryItem, type ProductCategory } from '../data/catalog';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock' | 'On Contract';

export interface InventoryFilters {
  category: ProductCategory | 'All';
  status: StockStatus | 'All';
  query: string;
}

export interface InventorySummary {
  totalSkus: number;
  totalUnitsInYard: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalYardValue: number;
  categoryCounts: Record<ProductCategory, number>;
}

export interface NewInventoryItemInput {
  sku: string;
  name: string;
  category: ProductCategory;
  dimensions: string;
  grade: string;
  unitPrice: string;
  priceUnit: 'sq ft' | 'piece' | 'running ft';
  stockQty: string;
  reorderPoint: string;
  yardBay: string;
  description: string;
}

export interface QuoteInput {
  productName: string;
  mobileNumber: string;
  areaSqFt?: string;
}

export function getStockStatus(
  stockQty: number,
  reorderPoint: number,
  isService?: boolean
): StockStatus {
  if (isService) {
    return stockQty > 0 ? 'On Contract' : 'Out of Stock';
  }
  if (stockQty <= 0) return 'Out of Stock';
  if (stockQty <= reorderPoint) return 'Low Stock';
  return 'In Stock';
}

export function filterInventoryItems(
  items: InventoryItem[],
  filters: InventoryFilters
): InventoryItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();
  return items.filter((item) => {
    if (filters.category !== 'All' && item.category !== filters.category) {
      return false;
    }
    const status = getStockStatus(item.stockQty, item.reorderPoint, item.isService);
    if (filters.status !== 'All' && status !== filters.status) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const searchable = [
        item.sku,
        item.name,
        item.category,
        item.dimensions,
        item.grade,
        item.yardBay,
        item.description,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function calculateInventorySummary(items: InventoryItem[]): InventorySummary {
  const categoryCounts = CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = 0;
      return acc;
    },
    {} as Record<ProductCategory, number>
  );

  let totalUnitsInYard = 0;
  let lowStockCount = 0;
  let outOfStockCount = 0;
  let totalYardValue = 0;

  for (const item of items) {
    categoryCounts[item.category] = (categoryCounts[item.category] ?? 0) + 1;
    const status = getStockStatus(item.stockQty, item.reorderPoint, item.isService);
    if (!item.isService) {
      totalUnitsInYard += item.stockQty;
      totalYardValue += item.stockQty * item.unitPrice;
    }
    if (status === 'Low Stock') lowStockCount += 1;
    if (status === 'Out of Stock') outOfStockCount += 1;
  }

  return {
    totalSkus: items.length,
    totalUnitsInYard,
    lowStockCount,
    outOfStockCount,
    totalYardValue,
    categoryCounts,
  };
}

export function adjustStockLevel(
  items: InventoryItem[],
  id: string,
  delta: number
): InventoryItem[] {
  return items.map((item) => {
    if (item.id !== id) return item;
    const nextQty = Math.max(0, item.stockQty + delta);
    return { ...item, stockQty: nextQty };
  });
}

export function validateNewItemInput(
  input: NewInventoryItemInput,
  existingSkus: string[]
): { valid: boolean; errors: Partial<Record<keyof NewInventoryItemInput, string>> } {
  const errors: Partial<Record<keyof NewInventoryItemInput, string>> = {};
  const trimmedSku = input.sku.trim().toUpperCase();
  const normalizedExisting = existingSkus.map((s) => s.trim().toUpperCase());

  if (!trimmedSku) {
    errors.sku = 'Enter a unique SKU code (e.g. SSP-CW-850).';
  } else if (normalizedExisting.includes(trimmedSku)) {
    errors.sku = 'This SKU already exists in yard inventory.';
  }

  if (input.name.trim().length < 3) {
    errors.name = 'Product name must be at least 3 characters.';
  }

  const parsedPrice = Number(input.unitPrice);
  if (!input.unitPrice.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
    errors.unitPrice = 'Enter a valid unit rate greater than 0.';
  }

  const parsedStock = Number(input.stockQty);
  if (
    input.stockQty.trim() === '' ||
    Number.isNaN(parsedStock) ||
    !Number.isInteger(parsedStock) ||
    parsedStock < 0
  ) {
    errors.stockQty = 'Enter a whole number 0 or greater.';
  }

  const parsedReorder = Number(input.reorderPoint);
  if (
    input.reorderPoint.trim() === '' ||
    Number.isNaN(parsedReorder) ||
    !Number.isInteger(parsedReorder) ||
    parsedReorder < 0
  ) {
    errors.reorderPoint = 'Enter a valid reorder threshold.';
  }

  if (!input.dimensions.trim()) {
    errors.dimensions = 'Specify dimensions or service scope.';
  }

  if (!input.yardBay.trim()) {
    errors.yardBay = 'Specify the Sohna yard bay or crew.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateQuoteRequest(
  input: QuoteInput
): { valid: boolean; errors: Partial<Record<keyof QuoteInput, string>> } {
  const errors: Partial<Record<keyof QuoteInput, string>> = {};

  if (input.productName.trim().length < 3) {
    errors.productName = 'Please enter the product or service you need a quote for.';
  }

  const digitsOnly = input.mobileNumber.replace(/[\s-]/g, '');
  if (!/^[6-9]\d{9}$/.test(digitsOnly)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportInventoryToCsv(items: InventoryItem[]): string {
  const headers = [
    'SKU',
    'Product / Service',
    'Category',
    'Dimensions',
    'Grade',
    'Rate (INR)',
    'Unit',
    'Yard Stock',
    'Reorder Level',
    'Status',
    'Yard Bay',
  ];

  const rows = items.map((item) => {
    const status = getStockStatus(item.stockQty, item.reorderPoint, item.isService);
    return [
      item.sku,
      item.name,
      item.category,
      item.dimensions,
      item.grade,
      item.unitPrice,
      item.priceUnit,
      item.stockQty,
      item.reorderPoint,
      status,
      item.yardBay,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}
