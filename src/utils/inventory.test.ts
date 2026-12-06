import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_INVENTORY } from '../data/catalog';
import {
  adjustStockLevel,
  calculateInventorySummary,
  exportInventoryToCsv,
  filterInventoryItems,
  getStockStatus,
  validateNewItemInput,
  validateQuoteRequest,
} from './inventory';

test('getStockStatus distinguishes In Stock, Low Stock, Out of Stock, and On Contract', () => {
  assert.equal(getStockStatus(200, 100, false), 'In Stock');
  assert.equal(getStockStatus(100, 100, false), 'Low Stock');
  assert.equal(getStockStatus(40, 100, false), 'Low Stock');
  assert.equal(getStockStatus(0, 100, false), 'Out of Stock');
  assert.equal(getStockStatus(5, 2, true), 'On Contract');
  assert.equal(getStockStatus(0, 2, true), 'Out of Stock');
});

test('calculateInventorySummary reflects all 13 IndiaMART products across 5 categories', () => {
  const summary = calculateInventorySummary(INITIAL_INVENTORY);
  assert.equal(summary.totalSkus, 13);
  assert.equal(summary.categoryCounts['Readymade Compound Wall'], 6);
  assert.equal(summary.categoryCounts['Concrete Wall Slab'], 3);
  assert.equal(summary.categoryCounts['Construction Service'], 2);
  assert.equal(summary.categoryCounts['Cement Pillar'], 1);
  assert.equal(summary.categoryCounts['Fencing Pole'], 1);
  assert.equal(summary.lowStockCount, 2);
  assert.ok(summary.totalUnitsInYard > 3000);
});

test('adjustStockLevel updates target item and clamps minimum stock at 0', () => {
  const afterRestock = adjustStockLevel(INITIAL_INVENTORY, 'rcw-01', 25);
  const restocked = afterRestock.find((i) => i.id === 'rcw-01');
  assert.equal(restocked?.stockQty, 445);

  const afterDeplete = adjustStockLevel(INITIAL_INVENTORY, 'rcw-04', -999);
  const depleted = afterDeplete.find((i) => i.id === 'rcw-04');
  assert.equal(depleted?.stockQty, 0);
});

test('filterInventoryItems filters accurately by category, stock status, and text query', () => {
  const slabs = filterInventoryItems(INITIAL_INVENTORY, {
    category: 'Concrete Wall Slab',
    status: 'All',
    query: '',
  });
  assert.equal(slabs.length, 3);

  const lowStock = filterInventoryItems(INITIAL_INVENTORY, {
    category: 'All',
    status: 'Low Stock',
    query: '',
  });
  assert.equal(lowStock.length, 2);

  const skuMatch = filterInventoryItems(INITIAL_INVENTORY, {
    category: 'All',
    status: 'All',
    query: 'SSP-PL-100',
  });
  assert.equal(skuMatch.length, 1);
  assert.equal(skuMatch[0].sku, 'SSP-PL-100');

  const descMatch = filterInventoryItems(INITIAL_INVENTORY, {
    category: 'All',
    status: 'All',
    query: 'H-Column',
  });
  assert.equal(descMatch.length, 2);
});

test('validateNewItemInput rejects empty/duplicate fields and accepts valid entries', () => {
  const invalid = validateNewItemInput(
    {
      sku: 'SSP-CW-800',
      name: 'Ab',
      category: 'Readymade Compound Wall',
      dimensions: '',
      grade: 'M30',
      unitPrice: '-5',
      priceUnit: 'sq ft',
      stockQty: '-1',
      reorderPoint: 'abc',
      yardBay: '',
      description: '',
    },
    ['SSP-CW-800']
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.sku);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.unitPrice);
  assert.ok(invalid.errors.stockQty);
  assert.ok(invalid.errors.reorderPoint);

  const valid = validateNewItemInput(
    {
      sku: 'SSP-CW-950',
      name: '10 Feet Perimeter Security Wall',
      category: 'Readymade Compound Wall',
      dimensions: '10 ft Height · 60 mm',
      grade: 'M35 RCC',
      unitPrice: '145',
      priceUnit: 'sq ft',
      stockQty: '180',
      reorderPoint: '60',
      yardBay: 'Bay A-5',
      description: 'Extra tall boundary wall',
    },
    ['SSP-CW-800']
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateQuoteRequest validates product name and 10-digit Indian mobile numbers', () => {
  assert.equal(
    validateQuoteRequest({ productName: '', mobileNumber: '12345' }).valid,
    false
  );
  assert.equal(
    validateQuoteRequest({ productName: '8 Feet Wall', mobileNumber: '5123456789' }).valid,
    false
  );
  assert.equal(
    validateQuoteRequest({ productName: '8 Feet Precast Compound Wall', mobileNumber: '9810123456' })
      .valid,
    true
  );
});

test('exportInventoryToCsv produces header row and escaped CSV lines', () => {
  const csv = exportInventoryToCsv(INITIAL_INVENTORY.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith('SKU,Product / Service,Category'));
  assert.ok(lines[1].includes('SSP-CW-800'));
});
