import { useState } from 'react';
import {
  Download,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  COMPANY_ALBUM,
  FACTSHEET_BASIC,
  FACTSHEET_STATUTORY,
  type FacilityAlbumItem,
  type InventoryItem,
  type ProductCategory,
} from '../data/catalog';
import {
  calculateInventorySummary,
  exportInventoryToCsv,
  filterInventoryItems,
  formatINR,
  getStockStatus,
  type StockStatus,
} from '../utils/inventory';

export type WorkspaceTab = 'catalog' | 'inventory' | 'facilities';

interface InventoryWorkspaceProps {
  items: InventoryItem[];
  activeTab: WorkspaceTab;
  selectedCategory: ProductCategory | 'All';
  hasCustomChanges: boolean;
  onTabChange: (tab: WorkspaceTab) => void;
  onCategoryChange: (category: ProductCategory | 'All') => void;
  onAdjustStock: (id: string, delta: number) => void;
  onRequestQuoteForProduct: (productName: string) => void;
  onOpenAddModal: () => void;
  onResetInventory: () => void;
}

export function InventoryWorkspace({
  items,
  activeTab,
  selectedCategory,
  hasCustomChanges,
  onTabChange,
  onCategoryChange,
  onAdjustStock,
  onRequestQuoteForProduct,
  onOpenAddModal,
  onResetInventory,
}: InventoryWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StockStatus | 'All'>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<FacilityAlbumItem | null>(null);
  const [csvFeedback, setCsvFeedback] = useState(false);

  const summary = calculateInventorySummary(items);
  const filteredItems = filterInventoryItems(items, {
    category: selectedCategory,
    status: activeTab === 'inventory' ? statusFilter : 'All',
    query: searchQuery,
  });

  const handleDownloadCsv = () => {
    const csvContent = exportInventoryToCsv(filteredItems);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'shri-shyam-precast-inventory.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCsvFeedback(true);
    window.setTimeout(() => setCsvFeedback(false), 2400);
  };

  const handleInspectInInventory = (item: InventoryItem) => {
    onCategoryChange(item.category);
    setSearchQuery(item.sku);
    onTabChange('inventory');
  };

  const resetFilters = () => {
    onCategoryChange('All');
    setStatusFilter('All');
    setSearchQuery('');
  };

  return (
    <section
      id="workspace"
      aria-label="Products catalog, yard inventory management, and projects gallery"
      className="scroll-mt-20 md:scroll-mt-24 bg-white py-16 md:py-22 border-b border-[#E4E7EB]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Centered Sphere Constructions Section Title + Segmented Workspace Switcher */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-[30px] md:text-[38px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B]">
            {activeTab === 'catalog'
              ? 'Products & Catalog'
              : activeTab === 'inventory'
                ? 'Yard Inventory'
                : 'Projects & Factsheet'}
          </h2>
          <span className="section-bar mx-auto mt-3.5" aria-hidden="true" />
          <p className="mt-5 text-[15px] leading-[1.65] text-[#556270]">
            Browse all {summary.totalSkus} precast lines, manage live Sohna stockyard inventory, or
            inspect our manufacturing unit album and GST statutory record.
          </p>
        </div>

        {/* Workspace Tab Bar */}
        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Catalog, inventory, and projects sections"
            className="inline-flex flex-wrap justify-center bg-[#F2F4F6] p-1 border border-[#DDE2E7]"
          >
            {(
              [
                { id: 'catalog', label: 'Products & Services' },
                { id: 'inventory', label: 'Yard Inventory Stock' },
                { id: 'facilities', label: 'Projects & Factsheet' },
              ] as const
            ).map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-5 py-2.5 font-display text-[11.5px] font-bold tracking-[0.09em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E2D3B] text-[#EDCD1F]'
                      : 'text-[#3B4956] hover:text-[#1E2D3B] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PRODUCTS & SERVICES CATALOG */}
        {activeTab === 'catalog' && (
          <div id="products" className="pt-9">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onCategoryChange('All')}
                  className={`px-3.5 py-2 text-[12px] font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === 'All'
                      ? 'bg-[#1E2D3B] text-[#EDCD1F] border-[#1E2D3B]'
                      : 'bg-[#F7F7F7] text-[#3B4956] border-[#DDE2E7] hover:border-[#1E2D3B]'
                  }`}
                >
                  All ({summary.totalSkus})
                </button>
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    className={`px-3.5 py-2 text-[12px] font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-[#1E2D3B] text-[#EDCD1F] border-[#1E2D3B]'
                        : 'bg-[#F7F7F7] text-[#3B4956] border-[#DDE2E7] hover:border-[#1E2D3B]'
                    }`}
                  >
                    {category} ({summary.categoryCounts[category] ?? 0})
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64 shrink-0">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-[#61707E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wall, slab, pillar..."
                  aria-label="Search products and services"
                  className="w-full pl-9 pr-3 py-2 text-[13px] bg-white border border-[#CFD6DD] text-[#1E2D3B] placeholder:text-[#7E8C99] focus:outline-none focus:border-[#1E2D3B]"
                />
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-[#F7F7F7] border border-[#DDE2E7] p-12 text-center">
                <p className="font-display text-[18px] font-bold text-[#1E2D3B]">
                  No products matched your current filter.
                </p>
                <p className="text-[14px] text-[#556270] mt-1.5">
                  Try clearing the search query or viewing all five precast categories.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 btn-navy px-5 py-2.5 font-display text-[11px] font-bold tracking-[0.1em] uppercase cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredItems.map((item) => {
                  const status = getStockStatus(item.stockQty, item.reorderPoint, item.isService);
                  return (
                    <article
                      key={item.id}
                      className="group bg-[#F7F7F7] border border-[#E4E7EB] flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#DDE2E7]">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-5 pb-0">
                          <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#61707E]">
                            <span className="truncate font-medium">{item.category}</span>
                            <span className="font-mono tabular-nums shrink-0">{item.sku}</span>
                          </div>

                          <h3 className="font-display text-[16px] font-bold text-[#1E2D3B] leading-[1.35] mt-1.5">
                            {item.name}
                          </h3>

                          <p className="text-[12.5px] text-[#556270] mt-1.5">
                            {item.dimensions} &middot; {item.grade}
                          </p>

                          <p className="text-[13.5px] leading-[1.64] text-[#4A5865] mt-2.5">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-4 mt-5 border-t border-[#E2E6EA]">
                        <div className="flex items-baseline justify-between gap-2 mb-4">
                          <div className="font-mono tabular-nums text-[16px] font-medium text-[#1E2D3B]">
                            {formatINR(item.unitPrice)}
                            <span className="font-sans text-[12px] text-[#61707E] font-normal">
                              {' '}
                              / {item.priceUnit}
                            </span>
                          </div>
                          <span
                            className={`text-[12px] font-semibold ${
                              status === 'Low Stock'
                                ? 'text-[#9A5B13]'
                                : status === 'Out of Stock'
                                  ? 'text-[#A62C2B]'
                                  : 'text-[#1E2D3B]'
                            }`}
                          >
                            {status}
                            {!item.isService && (
                              <span className="font-mono tabular-nums text-[#61707E] font-normal">
                                {' '}
                                ({item.stockQty})
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onRequestQuoteForProduct(item.name)}
                            className="flex-1 btn-navy py-2.5 px-3 font-display text-[11px] font-bold tracking-[0.09em] uppercase whitespace-nowrap cursor-pointer"
                          >
                            Get Best Price
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInspectInInventory(item)}
                            className="py-2.5 px-3 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B] bg-white hover:bg-[#EDCD1F] border border-[#CFD6DD] hover:border-[#EDCD1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Yard Stock
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: LIVE YARD INVENTORY MANAGEMENT */}
        {activeTab === 'inventory' && (
          <div id="inventory" className="pt-9">
            {/* Clean 4-Column Tabular KPI Strip */}
            <div
              data-testid="inventory-summary"
              className="grid grid-cols-2 lg:grid-cols-4 gap-5 bg-[#F7F7F7] border border-[#E4E7EB] p-6 mb-7"
            >
              <div className="lg:pr-5 lg:border-r lg:border-[#DDE2E7]">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#61707E]">
                  Catalog SKUs
                </p>
                <p
                  data-testid="metric-total-skus"
                  className="font-mono tabular-nums text-[26px] font-medium text-[#1E2D3B] mt-1"
                >
                  {summary.totalSkus}
                </p>
                <p className="text-[12px] text-[#61707E]">Across 5 product categories</p>
              </div>
              <div className="lg:pr-5 lg:border-r lg:border-[#DDE2E7]">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#61707E]">
                  Units Ready in Yard
                </p>
                <p
                  data-testid="metric-total-units"
                  className="font-mono tabular-nums text-[26px] font-medium text-[#1E2D3B] mt-1"
                >
                  {summary.totalUnitsInYard.toLocaleString('en-IN')}
                </p>
                <p className="text-[12px] text-[#61707E]">Sohna bays A-1 through D-2</p>
              </div>
              <div className="lg:pr-5 lg:border-r lg:border-[#DDE2E7]">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#61707E]">
                  Reorder Attention
                </p>
                <p className="font-mono tabular-nums text-[26px] font-medium text-[#9A5B13] mt-1">
                  {summary.lowStockCount + summary.outOfStockCount}
                </p>
                <p className="text-[12px] text-[#61707E]">
                  {summary.lowStockCount} low stock &middot; {summary.outOfStockCount} out of stock
                </p>
              </div>
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#61707E]">
                  Ready Yard Valuation
                </p>
                <p className="font-mono tabular-nums text-[26px] font-medium text-[#1E2D3B] mt-1">
                  {formatINR(summary.totalYardValue)}
                </p>
                <p className="text-[12px] text-[#61707E]">Ex-factory Sohna dispatch rate</p>
              </div>
            </div>

            {/* Inventory Control Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-[200px] max-w-xs">
                  <Search
                    aria-hidden="true"
                    className="w-4 h-4 text-[#61707E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by SKU, bay, name..."
                    aria-label="Filter inventory table"
                    className="w-full pl-9 pr-3 py-2 text-[13px] bg-white border border-[#CFD6DD] text-[#1E2D3B] placeholder:text-[#7E8C99] focus:outline-none focus:border-[#1E2D3B]"
                  />
                </div>

                <select
                  aria-label="Filter inventory by category"
                  value={selectedCategory}
                  onChange={(e) => onCategoryChange(e.target.value as ProductCategory | 'All')}
                  className="py-2 px-3 text-[13px] bg-white border border-[#CFD6DD] text-[#1E2D3B] focus:outline-none focus:border-[#1E2D3B]"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter inventory by stock status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StockStatus | 'All')}
                  className="py-2 px-3 text-[13px] bg-white border border-[#CFD6DD] text-[#1E2D3B] focus:outline-none focus:border-[#1E2D3B]"
                >
                  <option value="All">All Statuses</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="On Contract">On Contract</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E2D3B] bg-[#F7F7F7] hover:bg-[#ECEFF2] border border-[#CFD6DD] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  {csvFeedback ? 'CSV Exported' : 'Download CSV'}
                </button>
                {hasCustomChanges && (
                  <button
                    type="button"
                    onClick={onResetInventory}
                    className="inline-flex items-center gap-1.5 px-3 py-2 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#556270] hover:text-[#1E2D3B] bg-[#F2F4F6] hover:bg-[#E4E8EC] border border-[#CFD6DD] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-1.5 btn-yellow px-4 py-2 font-display text-[11px] font-bold tracking-[0.09em] uppercase whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Inventory Item
                </button>
              </div>
            </div>

            {/* Structured Yard Inventory Table */}
            <div className="bg-white border border-[#DCE1E6] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#1E2D3B] text-white font-display text-[11px] font-bold tracking-[0.1em] uppercase">
                    <th className="py-3.5 px-4">SKU &amp; Item</th>
                    <th className="py-3.5 px-3">Category &amp; Spec</th>
                    <th className="py-3.5 px-3">Yard Bay</th>
                    <th className="py-3.5 px-3 text-right">Rate</th>
                    <th className="py-3.5 px-3 text-right">Stock / Min</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 px-4 text-right">Adjust Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E9ED] text-[13.5px]">
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 px-4 text-center text-[#556270]">
                        No stock items match your filter.{' '}
                        <button
                          type="button"
                          onClick={resetFilters}
                          className="underline text-[#1E2D3B] font-semibold cursor-pointer"
                        >
                          Clear filters
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => {
                      const status = getStockStatus(
                        item.stockQty,
                        item.reorderPoint,
                        item.isService
                      );
                      const step = item.isService ? 1 : 10;
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-[#F7F9FB] transition-colors align-middle"
                        >
                          <td className="py-3.5 px-4">
                            <div className="font-mono text-[11.5px] text-[#61707E] tabular-nums">
                              {item.sku}
                            </div>
                            <div className="font-semibold text-[#1E2D3B] mt-0.5">{item.name}</div>
                          </td>
                          <td className="py-3.5 px-3">
                            <div className="text-[#1E2D3B]">{item.category}</div>
                            <div className="text-[12px] text-[#61707E]">{item.dimensions}</div>
                          </td>
                          <td className="py-3.5 px-3 font-mono text-[12px] text-[#3B4956]">
                            {item.yardBay}
                          </td>
                          <td className="py-3.5 px-3 text-right font-mono tabular-nums text-[#1E2D3B]">
                            {formatINR(item.unitPrice)}
                            <span className="font-sans text-[11px] text-[#61707E]">
                              /{item.priceUnit}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right font-mono tabular-nums">
                            <span className="font-semibold text-[#1E2D3B]">{item.stockQty}</span>
                            <span className="text-[#7E8C99]"> / {item.reorderPoint}</span>
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`text-[12px] font-semibold ${
                                status === 'Out of Stock'
                                  ? 'text-[#A62C2B]'
                                  : status === 'Low Stock'
                                    ? 'text-[#9A5B13]'
                                    : status === 'On Contract'
                                      ? 'text-[#2B5876]'
                                      : 'text-[#1E2D3B]'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onAdjustStock(item.id, -step)}
                                disabled={item.stockQty === 0}
                                aria-label={`Decrease stock of ${item.name} by ${step}`}
                                className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-[11.5px] font-mono tabular-nums text-[#1E2D3B] bg-[#F2F4F6] hover:bg-[#E2E6EA] disabled:opacity-40 border border-[#CFD6DD] transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3" aria-hidden="true" />
                                {step}
                              </button>
                              <button
                                type="button"
                                onClick={() => onAdjustStock(item.id, step)}
                                aria-label={`Restock ${item.name} by ${step}`}
                                className="inline-flex items-center gap-0.5 px-2.5 py-1.5 text-[11.5px] font-mono tabular-nums text-white bg-[#1E2D3B] hover:bg-[#EDCD1F] hover:text-[#1E2D3B] border border-[#1E2D3B] hover:border-[#EDCD1F] transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3" aria-hidden="true" />
                                {step}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS GALLERY (COMPANY ALBUM) & STATUTORY FACTSHEET */}
        {activeTab === 'facilities' && (
          <div id="projects" className="pt-9 space-y-14">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h3 className="font-display text-[20px] font-bold uppercase tracking-[0.06em] text-[#1E2D3B]">
                  Company Album &amp; Sohna Facility
                </h3>
                <span className="text-[13px] text-[#61707E]">
                  Click any photograph to inspect full site view
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {COMPANY_ALBUM.map((photo) => (
                  <figure key={photo.id} className="group flex flex-col bg-[#F7F7F7] border border-[#E4E7EB] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(photo)}
                      aria-label={`Inspect photo: ${photo.title} — ${photo.subtitle}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#DDE2E7] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#EDCD1F]"
                    >
                      <img
                        src={photo.image}
                        alt={`${photo.title} — ${photo.subtitle}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-[#1E2D3B]/0 group-hover:bg-[#1E2D3B]/55 transition-colors duration-200 flex items-end p-4">
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#EDCD1F] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          Inspect Photo
                        </span>
                      </div>
                    </button>
                    <figcaption className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-[13px] font-bold uppercase tracking-[0.05em] text-[#1E2D3B]">
                          {photo.title}
                        </span>
                        <span className="text-[11.5px] text-[#61707E]">{photo.areaLabel}</span>
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[#4A5865] mt-1.5">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Statutory Factsheet */}
            <div className="pt-10 border-t border-[#E4E7EB]">
              <h3 className="font-display text-[20px] font-bold uppercase tracking-[0.06em] text-[#1E2D3B] mb-6">
                Company Factsheet &amp; Statutory Profile
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 bg-[#F7F7F7] border border-[#E4E7EB] p-6 sm:p-7">
                  <h4 className="font-display text-[12px] font-bold tracking-[0.12em] uppercase text-[#1E2D3B] pb-3 border-b-2 border-[#EDCD1F]">
                    Basic Information
                  </h4>
                  <dl className="divide-y divide-[#E4E7EB] text-[13.5px]">
                    {FACTSHEET_BASIC.map((row) => (
                      <div
                        key={row.label}
                        className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                      >
                        <dt className="sm:col-span-5 text-[#61707E] font-medium">{row.label}</dt>
                        <dd className="sm:col-span-7 text-[#1E2D3B] font-medium">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-5 bg-[#1E2D3B] text-white p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-[12px] font-bold tracking-[0.12em] uppercase text-[#EDCD1F] pb-3 border-b border-white/15">
                      Statutory Profile
                    </h4>
                    <dl className="divide-y divide-white/10 text-[13.5px]">
                      {FACTSHEET_STATUTORY.map((row) => (
                        <div key={row.label} className="py-3.5">
                          <dt className="text-[#A8B6C3] text-[11.5px] uppercase tracking-[0.08em]">
                            {row.label}
                          </dt>
                          <dd
                            className={`text-white mt-1 ${
                              row.mono ? 'font-mono text-[15px] font-medium tracking-wider text-[#EDCD1F]' : ''
                            }`}
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => onRequestQuoteForProduct('Bulk Precast Compound Wall Supply')}
                      className="w-full btn-yellow py-3 px-4 font-display text-[11.5px] font-bold tracking-[0.1em] uppercase cursor-pointer"
                    >
                      Request GST Proforma Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Dialog for Company Album */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.title} preview`}
          className="fixed inset-0 z-50 bg-[#0F1821]/80 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white border border-[#DCE1E6] max-w-2xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1E2D3B] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h4 className="font-display text-[17px] font-bold uppercase tracking-[0.04em]">
                  {selectedPhoto.title}
                </h4>
                <p className="text-[12px] text-[#EDCD1F] mt-0.5">
                  {selectedPhoto.subtitle} &middot; {selectedPhoto.areaLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="w-9 h-9 inline-flex items-center justify-center text-white hover:bg-[#2A3E50] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F7F7]">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[60vh] object-cover"
              />
              <p className="text-[14px] text-[#3B4956] mt-3.5">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
