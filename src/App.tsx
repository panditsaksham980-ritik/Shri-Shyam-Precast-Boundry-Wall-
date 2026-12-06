import { useEffect, useState } from 'react';
import { AddInventoryModal } from './components/AddInventoryModal';
import { FooterBar } from './components/FooterBar';
import { Header, type NavSection } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { InventoryWorkspace, type WorkspaceTab } from './components/InventoryWorkspace';
import { PreFooterSection } from './components/PreFooterSection';
import { PromiseSection } from './components/PromiseSection';
import { QuoteModal } from './components/QuoteModal';
import { WhyChooseGrid } from './components/WhyChooseGrid';
import {
  INITIAL_INVENTORY,
  type InventoryItem,
  type ProductCategory,
  type QuoteSubmission,
} from './data/catalog';
import { adjustStockLevel, calculateInventorySummary } from './utils/inventory';

const INVENTORY_STORAGE_KEY = 'shri_shyam_precast_inventory_v2';
const QUOTES_STORAGE_KEY = 'shri_shyam_precast_quotes_v1';

function loadStoredInventory(): { items: InventoryItem[]; customized: boolean } {
  try {
    const raw = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (!raw) return { items: INITIAL_INVENTORY, customized: false };
    const parsed = JSON.parse(raw) as InventoryItem[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return { items: parsed, customized: true };
    }
  } catch {
    // Fall back to seed data
  }
  return { items: INITIAL_INVENTORY, customized: false };
}

function loadStoredQuotes(): QuoteSubmission[] {
  try {
    const raw = window.localStorage.getItem(QUOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuoteSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const initialState = loadStoredInventory();
  const [items, setItems] = useState<InventoryItem[]>(initialState.items);
  const [hasCustomChanges, setHasCustomChanges] = useState<boolean>(initialState.customized);
  const [quotes, setQuotes] = useState<QuoteSubmission[]>(loadStoredQuotes);

  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalProduct, setQuoteModalProduct] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);

  useEffect(() => {
    if (hasCustomChanges) {
      try {
        window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Ignore storage errors in private contexts
      }
    }
  }, [items, hasCustomChanges]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotes));
    } catch {
      // Ignore storage errors
    }
  }, [quotes]);

  const summary = calculateInventorySummary(items);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (section: NavSection) => {
    setActiveNav(section);
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (section === 'services') {
      scrollToElement('services');
      return;
    }
    if (section === 'inventory') {
      setWorkspaceTab('inventory');
      scrollToElement('workspace');
      return;
    }
    if (section === 'projects') {
      setWorkspaceTab('facilities');
      scrollToElement('workspace');
      return;
    }
    if (section === 'contact') {
      scrollToElement('contact');
    }
  };

  const handleSelectCategoryFromShowcase = (category: ProductCategory) => {
    setSelectedCategory(category);
    setWorkspaceTab('catalog');
    setActiveNav('services');
    scrollToElement('workspace');
  };

  const handleViewFacilities = () => {
    setWorkspaceTab('facilities');
    setActiveNav('projects');
    scrollToElement('workspace');
  };

  const handleAdjustStock = (id: string, delta: number) => {
    setItems((prev) => adjustStockLevel(prev, id, delta));
    setHasCustomChanges(true);
  };

  const handleAddItem = (newItem: InventoryItem) => {
    setItems((prev) => [newItem, ...prev]);
    setHasCustomChanges(true);
    setSelectedCategory('All');
  };

  const handleResetInventory = () => {
    setItems(INITIAL_INVENTORY);
    setHasCustomChanges(false);
    try {
      window.localStorage.removeItem(INVENTORY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenQuote = (productName = '') => {
    setQuoteModalProduct(productName);
    setQuoteModalOpen(true);
  };

  const handleSubmitQuote = (payload: {
    productName: string;
    mobileNumber: string;
    areaSqFt: string;
  }): QuoteSubmission => {
    const nextNumber = 101 + quotes.length;
    const entry: QuoteSubmission = {
      id: `q-${Date.now()}`,
      referenceCode: `SSP-Q-${nextNumber}`,
      productName: payload.productName,
      mobileNumber: payload.mobileNumber,
      areaSqFt: payload.areaSqFt,
      submittedAt: new Date().toISOString(),
    };
    setQuotes((prev) => [entry, ...prev]);
    return entry;
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#3B4956]">
      <Header
        activeSection={activeNav}
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote('')}
      />

      <main className="flex-1">
        <HeroStage
          onScrollToServices={() => handleNavigate('services')}
          onExploreProducts={() => {
            setWorkspaceTab('catalog');
            setActiveNav('services');
            scrollToElement('workspace');
          }}
          onOpenInventory={() => handleNavigate('inventory')}
        />

        <WhyChooseGrid
          categoryCounts={summary.categoryCounts}
          onSelectCategory={handleSelectCategoryFromShowcase}
          onViewFacilities={handleViewFacilities}
        />

        <PromiseSection
          totalSkus={summary.totalSkus}
          totalUnitsInYard={summary.totalUnitsInYard}
          onViewFactsheet={handleViewFacilities}
        />

        <InventoryWorkspace
          items={items}
          activeTab={workspaceTab}
          selectedCategory={selectedCategory}
          hasCustomChanges={hasCustomChanges}
          onTabChange={(tab) => {
            setWorkspaceTab(tab);
            setActiveNav(
              tab === 'catalog' ? 'services' : tab === 'inventory' ? 'inventory' : 'projects'
            );
          }}
          onCategoryChange={setSelectedCategory}
          onAdjustStock={handleAdjustStock}
          onRequestQuoteForProduct={handleOpenQuote}
          onOpenAddModal={() => setAddModalOpen(true)}
          onResetInventory={handleResetInventory}
        />

        <PreFooterSection
          items={items}
          quotes={quotes}
          onSubmitQuote={handleSubmitQuote}
          onViewFactsheet={handleViewFacilities}
        />
      </main>

      <FooterBar />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialProduct={quoteModalProduct}
        items={items}
        recentQuotes={quotes}
        onClose={() => setQuoteModalOpen(false)}
        onSubmitQuote={handleSubmitQuote}
      />

      <AddInventoryModal
        isOpen={addModalOpen}
        existingSkus={items.map((item) => item.sku)}
        onClose={() => setAddModalOpen(false)}
        onAddItem={handleAddItem}
      />
    </div>
  );
}
