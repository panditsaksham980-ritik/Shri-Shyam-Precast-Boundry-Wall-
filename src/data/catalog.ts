export type ProductCategory =
  | 'Readymade Compound Wall'
  | 'Concrete Wall Slab'
  | 'Construction Service'
  | 'Cement Pillar'
  | 'Fencing Pole';

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  dimensions: string;
  grade: string;
  unitPrice: number;
  priceUnit: 'sq ft' | 'piece' | 'running ft';
  stockQty: number;
  reorderPoint: number;
  isService?: boolean;
  yardBay: string;
  description: string;
  image: string;
}

export interface FacilityAlbumItem {
  id: string;
  title: string;
  subtitle: string;
  areaLabel: string;
  caption: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  organization: string;
}

export interface QuoteSubmission {
  id: string;
  referenceCode: string;
  productName: string;
  mobileNumber: string;
  areaSqFt: string;
  submittedAt: string;
}

// 100% real photographs downloaded directly from Shri Shyam Precast Boundry Wall's IndiaMART profile
export const IMAGES = {
  heroWall: '/assets/indiamart/prod-wall-8ft.jpg',
  compoundWall: '/assets/indiamart/prod-wall-6ft.jpg',
  wallSlabs: '/assets/indiamart/prod-slab-5ft-plain.jpg',
  cementPillars: '/assets/indiamart/prod-cement-pillar.jpg',
  manufacturingUnit: '/assets/indiamart/album-exterior-area.jpg',
  // Product photos
  wall8ft: '/assets/indiamart/prod-wall-8ft.jpg',
  wall8ftAlt: '/assets/indiamart/prod-wall-8ft-alt.jpg',
  wall7ft: '/assets/indiamart/prod-wall-7ft.jpg',
  wall6ft: '/assets/indiamart/prod-wall-6ft.jpg',
  wall5ft: '/assets/indiamart/prod-wall-5ft.jpg',
  wall45ft: '/assets/indiamart/prod-wall-4-5ft.jpg',
  wall4ft: '/assets/indiamart/prod-wall-4ft.jpg',
  slab6ftAbstract: '/assets/indiamart/prod-slab-6ft-abstract.jpg',
  slab5ftPlain: '/assets/indiamart/prod-slab-5ft-plain.jpg',
  slab5ftWavy: '/assets/indiamart/prod-slab-5ft-wavy.jpg',
  cementPillar: '/assets/indiamart/prod-cement-pillar.jpg',
  fencingPole: '/assets/indiamart/prod-fencing-pole.jpg',
  // Company album photos
  albumWarehouse: '/assets/indiamart/album-warehouse-facilities.png',
  albumManufacturing: '/assets/indiamart/album-manufacturing-unit.png',
  albumSignboard: '/assets/indiamart/album-signboard.png',
  albumExterior: '/assets/indiamart/album-exterior-area.jpg',
  albumStock: '/assets/indiamart/album-stock.png',
  albumTeam: '/assets/indiamart/album-team.jpg',
} as const;

export const CATEGORIES: ProductCategory[] = [
  'Readymade Compound Wall',
  'Concrete Wall Slab',
  'Construction Service',
  'Cement Pillar',
  'Fencing Pole',
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  // Readymade Compound Wall (6 products from IndiaMART)
  {
    id: 'rcw-01',
    sku: 'SSP-CW-800',
    name: '8 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '8 ft Height · 50 mm Panel',
    grade: 'M30 Prestressed RCC',
    unitPrice: 90,
    priceUnit: 'sq ft',
    stockQty: 420,
    reorderPoint: 120,
    yardBay: 'Bay A-1',
    description:
      'Outdoor cement readymade compound wall with decorative crown and interlocking slabs built for warehouses, commercial estates, and farmhouses.',
    image: IMAGES.wall8ft,
  },
  {
    id: 'rcw-02',
    sku: 'SSP-CW-700',
    name: '7 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '7 ft Height · Paint-Coated Panel',
    grade: 'M30 Vibrated RCC',
    unitPrice: 95,
    priceUnit: 'sq ft',
    stockQty: 310,
    reorderPoint: 100,
    yardBay: 'Bay A-2',
    description:
      'Paint-coated textured 7-foot RCC readymade boundary wall combining abstract geometric relief panels with reinforced vertical columns.',
    image: IMAGES.wall7ft,
  },
  {
    id: 'rcw-03',
    sku: 'SSP-CW-600',
    name: '6 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '6 ft Height · Rectangular Brick Pattern',
    grade: 'M30 Reinforced RCC',
    unitPrice: 85,
    priceUnit: 'sq ft',
    stockQty: 540,
    reorderPoint: 150,
    yardBay: 'Bay A-3',
    description:
      'Rectangular brick-texture precast concrete compound wall for homes, residential plots, and gated estates.',
    image: IMAGES.wall6ft,
  },
  {
    id: 'rcw-04',
    sku: 'SSP-CW-500',
    name: '5 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '5 ft Height · Color-Coated Garden Wall',
    grade: 'M25 Vibrated RCC',
    unitPrice: 80,
    priceUnit: 'sq ft',
    stockQty: 68,
    reorderPoint: 80,
    yardBay: 'Bay A-4',
    description:
      'Clean horizontal-plank 5-foot RCC readymade compound wall ideal for gardens, farm plots, and schools.',
    image: IMAGES.wall5ft,
  },
  {
    id: 'rcw-05',
    sku: 'SSP-CW-450',
    name: '4.5 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '4.5 ft Height · Wavy-Top Brick Finish',
    grade: 'M25 Reinforced RCC',
    unitPrice: 78,
    priceUnit: 'sq ft',
    stockQty: 195,
    reorderPoint: 80,
    yardBay: 'Bay B-1',
    description:
      'Compact 4.5-foot precast boundary wall featuring scalloped wave top coping and crisp block-course panels.',
    image: IMAGES.wall45ft,
  },
  {
    id: 'rcw-06',
    sku: 'SSP-CW-400',
    name: '4 Feet RCC Readymade Compound Wall',
    category: 'Readymade Compound Wall',
    dimensions: '4 ft Height · 40 mm Panel',
    grade: 'M25 Reinforced RCC',
    unitPrice: 75,
    priceUnit: 'sq ft',
    stockQty: 260,
    reorderPoint: 100,
    yardBay: 'Bay B-2',
    description:
      'Lightweight 40 mm reinforced precast compound wall for fast perimeter demarcation across agricultural and urban plots.',
    image: IMAGES.wall4ft,
  },

  // Concrete Wall Slab (3 products from IndiaMART)
  {
    id: 'cws-01',
    sku: 'SSP-SL-600',
    name: '6 Feet Abstract Precast Concrete Wall Slab',
    category: 'Concrete Wall Slab',
    dimensions: '6 ft Length · Abstract Geometric Relief',
    grade: 'M30 Vibrated Concrete',
    unitPrice: 410,
    priceUnit: 'piece',
    stockQty: 840,
    reorderPoint: 200,
    yardBay: 'Bay C-1',
    description:
      'Molded 6-foot abstract-pattern concrete wall planks cured in our Sohna stockyard for architectural boundary walls.',
    image: IMAGES.slab6ftAbstract,
  },
  {
    id: 'cws-02',
    sku: 'SSP-SL-501',
    name: '5 Feet Plain Precast Concrete Wall Slab',
    category: 'Concrete Wall Slab',
    dimensions: '5 ft Length · Plain Smooth Finish',
    grade: 'M30 Prestressed Concrete',
    unitPrice: 340,
    priceUnit: 'piece',
    stockQty: 92,
    reorderPoint: 110,
    yardBay: 'Bay C-2',
    description:
      'Smooth-faced 5-foot plain precast wall slabs engineered for fast stacking between slotted H-column cement pillars.',
    image: IMAGES.slab5ftPlain,
  },
  {
    id: 'cws-03',
    sku: 'SSP-SL-502',
    name: '5 Feet Wavy Precast Concrete Wall Slab',
    category: 'Concrete Wall Slab',
    dimensions: '5 ft Length · Scalloped Wave Coping',
    grade: 'M30 Molded Concrete',
    unitPrice: 375,
    priceUnit: 'piece',
    stockQty: 315,
    reorderPoint: 120,
    yardBay: 'Bay C-3',
    description:
      'Decorative wavy-top coping slabs designed to crown readymade precast boundary walls with a finished architectural roofline.',
    image: IMAGES.slab5ftWavy,
  },

  // Construction Service (2 services from IndiaMART)
  {
    id: 'csv-01',
    sku: 'SSP-SV-001',
    name: 'Turnkey Compound Wall Installation Service',
    category: 'Construction Service',
    dimensions: 'Excavation · Pillar Grouting · Slab Erection',
    grade: 'Complete Civil Works',
    unitPrice: 28,
    priceUnit: 'sq ft',
    stockQty: 12,
    reorderPoint: 3,
    isService: true,
    yardBay: 'Field Crew A',
    description:
      'On-site precast boundary erection performed by our experienced Sohna field crew across Gurugram, Palwal, and NCR.',
    image: IMAGES.albumTeam,
  },
  {
    id: 'csv-02',
    sku: 'SSP-SV-002',
    name: 'Commercial Plot Boundary Works Contract',
    category: 'Construction Service',
    dimensions: 'All Types of Civil & Fencing Work',
    grade: 'Turnkey Supply & Erection',
    unitPrice: 110,
    priceUnit: 'sq ft',
    stockQty: 8,
    reorderPoint: 2,
    isService: true,
    yardBay: 'Field Crew B',
    description:
      'Complete material-plus-labor boundary wall and wire fencing contract for factories, agricultural estates, and commercial plots.',
    image: IMAGES.albumManufacturing,
  },

  // Cement Pillar (1 product from IndiaMART)
  {
    id: 'cpl-01',
    sku: 'SSP-PL-100',
    name: 'Cement Precast Boundary Pillar',
    category: 'Cement Pillar',
    dimensions: 'Slotted H-Column · 6 ft to 10 ft',
    grade: 'M35 Reinforced RCC',
    unitPrice: 680,
    priceUnit: 'piece',
    stockQty: 460,
    reorderPoint: 140,
    yardBay: 'Bay D-1',
    description:
      'Heavy-duty slotted H-section cement boundary pillars cast with reinforced steel bars to hold precast concrete wall slabs firmly.',
    image: IMAGES.cementPillar,
  },

  // Fencing Pole (1 product from IndiaMART)
  {
    id: 'fpl-01',
    sku: 'SSP-FP-200',
    name: 'RCC Wire Fencing Pole',
    category: 'Fencing Pole',
    dimensions: 'Pre-Drilled RCC Pole · 6 ft to 8 ft',
    grade: 'M30 Precast Concrete',
    unitPrice: 310,
    priceUnit: 'piece',
    stockQty: 580,
    reorderPoint: 150,
    yardBay: 'Bay D-2',
    description:
      'Pre-drilled white-grey RCC wire fencing poles ready for barbed wire and chain-link perimeter fencing.',
    image: IMAGES.fencingPole,
  },
];

export const COMPANY_ALBUM: FacilityAlbumItem[] = [
  {
    id: 'alb-1',
    title: 'Warehouse Facilities',
    subtitle: 'Warehouse Facilities',
    areaLabel: 'Sohna Stockyard',
    caption: 'Stacked slotted H-column cement pillars and brick-pattern precast slabs stored in our Sohna yard.',
    image: IMAGES.albumWarehouse,
  },
  {
    id: 'alb-2',
    title: 'Manufacturing Unit',
    subtitle: 'Our Manufacturing Area',
    areaLabel: 'Casting & Mixing',
    caption: 'On-site concrete drum mixer, steel pillar molds, and vibration table operating at our Sancholi plant.',
    image: IMAGES.albumManufacturing,
  },
  {
    id: 'alb-3',
    title: 'Our Infrastructure',
    subtitle: 'Our Signboard',
    areaLabel: 'Vill. Sancholi, Sohna',
    caption: 'Shri Shyam Precast Boundry Wall roadside signboard opposite Govt. School, Village Sancholi, Sohna-122103.',
    image: IMAGES.albumSignboard,
  },
  {
    id: 'alb-4',
    title: 'Infrastructural Set-Up',
    subtitle: 'Our Exterior Area',
    areaLabel: 'Main Yard Entry',
    caption: 'Full exterior frontage and vehicle dispatch gate along Palwal Sohna Road displaying sample precast walls.',
    image: IMAGES.albumExterior,
  },
  {
    id: 'alb-5',
    title: 'Our Warehouse',
    subtitle: 'Our Stock',
    areaLabel: 'Curing Bed Rows',
    caption: 'Long rows of freshly cast and cured slotted RCC boundary columns ready for dispatch.',
    image: IMAGES.albumStock,
  },
  {
    id: 'alb-6',
    title: 'Infrastructure & Team',
    subtitle: 'Our Team',
    areaLabel: 'Site Erection Crew',
    caption: 'Our civil erection team installing precast pillars and base slabs on-site in the Sohna hills region.',
    image: IMAGES.albumTeam,
  },
];

export const FACTSHEET_BASIC = [
  { label: 'Nature of Business', value: 'Manufacturer' },
  {
    label: 'Additional Business',
    value: 'Factory / Manufacturing, Works Contract, Supplier of Services, Recipient of Goods or Services',
  },
  { label: 'Company CEO', value: 'Satyawati' },
  { label: 'Contact Representative', value: 'Jitendra (CEO)' },
  { label: 'Total Number of Employees', value: 'Upto 10 People' },
  { label: 'GST Registration Date', value: '2025' },
  { label: 'Legal Status of Firm', value: 'Proprietorship' },
  { label: 'Industry Experience', value: '5+ Years' },
];

export const FACTSHEET_STATUTORY = [
  { label: 'GST No.', value: '06LSTPS7517Q1Z9', mono: true },
  {
    label: 'Registered Unit Address',
    value: 'Opp. Govt. School, Village Sancholi, Palwal Sohna Road, Sohna, Gurugram, Haryana - 122103',
    mono: false,
  },
  { label: 'Direct Yard Phone', value: '+91 8607194114 / +91 7015505830', mono: true },
  { label: 'Primary Service Region', value: 'Sohna, Gurugram, Manesar, Palwal & Delhi NCR', mono: false },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Shri Shyam Precast completed our 650-foot warehouse boundary wall in Sohna ahead of schedule. Every slab slotted cleanly with uniform finish and zero site wastage.',
    author: 'Rajesh Sharma',
    organization: 'Logistics Park Owner, Sohna Road',
  },
  {
    id: 't2',
    quote:
      'Consistent M30 concrete density across all 8-foot panels and slotted pillars. Direct factory dispatch saved us three weeks compared to conventional brick masonry.',
    author: 'Vikram Singh Yadav',
    organization: 'Project Engineer, IMT Manesar',
  },
  {
    id: 't3',
    quote:
      'Transparent pricing, GST-billed supply, and an experienced erection team. We ordered stone-pattern boundary slabs and fencing poles for two farm plots in Gurugram.',
    author: 'Anil Deswal',
    organization: 'Estate Developer, Gurugram',
  },
];
