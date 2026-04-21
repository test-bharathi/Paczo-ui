// ============================================================
// mockApi.js — Simulates all Paczo backend API calls
// ============================================================

const BASE_URL = "http://localhost:8081/api";

// ─────────────────────────────────────────────
// Mock Data Store
// ─────────────────────────────────────────────

const PRODUCT_IMAGES = {
  101: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200",
  102: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200",
  103: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=200",
  104: "https://images.unsplash.com/photo-1587316205684-08db8bdbcdc2?w=200",
  105: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200",
  109: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200",
  110: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=200",
  111: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200",
  112: "https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?w=200",
  113: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200",
  114: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=200",
  115: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=200",
  116: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200",
  117: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200",
  118: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200",
  119: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200",
  120: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200",
  121: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=200",
  122: "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=200",
  123: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200",
  133: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200",
  139: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200",
};

const getImg = (id) => PRODUCT_IMAGES[id] || ``;

const makeProduct = (id, name, orig = 150, disc = 120, rating = 4) => ({
  id,
  name,
  originalPrice: orig,
  discountPrice: disc,
  ratings: rating,
  image: getImg(id),
});

// All categories with full product lists
const ALL_PRODUCTS = {
  PCAT1001: {
    id: "PCAT1001",
    name: "Cups & Glass",
    totalElements: 7,
    totalPages: 2,
    allProducts: [
      makeProduct(101, "Paper Tea Cup", 150, 120, 5),
      makeProduct(102, "Paper Water Cup", 160, 130, 4),
      makeProduct(103, "Paper Juice Cup", 140, 110, 4),
      makeProduct(104, "Paper Cup Bottom Size 5.2", 155, 125, 5),
      makeProduct(105, "Paper Cup Bottom Size 5.7", 165, 135, 4),
      makeProduct(106, "Ripple Paper Cup", 180, 145, 5),
      makeProduct(107, "Double Wall Paper Cup", 200, 160, 4),
    ],
  },
  PCAT1002: {
    id: "PCAT1002",
    name: "Containers",
    totalElements: 5,
    totalPages: 1,
    allProducts: [
      makeProduct(114, "Glass Aluminium Container", 200, 160, 5),
      makeProduct(115, "Muffin Cup Aluminium Container", 180, 145, 4),
      makeProduct(116, "Tea Cup Aluminium Container", 170, 135, 4),
      makeProduct(117, "Juice/Water/Glass Aluminium Container", 190, 155, 5),
      makeProduct(118, "Aluminium Partition Container", 210, 170, 4),
    ],
  },
  PCAT1003: {
    id: "PCAT1003",
    name: "Partition Box/Trays & Plates",
    totalElements: 6,
    totalPages: 2,
    allProducts: [
      makeProduct(109, "Paper Plate Silver", 80, 65, 5),
      makeProduct(110, "Bio Paper Plate White", 90, 72, 4),
      makeProduct(111, "Paper Plate (Square)", 85, 68, 4),
      makeProduct(112, "Sugar Cane Paper Plate (Round)", 95, 76, 5),
      makeProduct(113, "Sugar Cane Plate (Square)", 92, 74, 4),
      makeProduct(108, "Kraft Paper Tray", 110, 88, 5),
    ],
  },
  PCAT1004: {
    id: "PCAT1004",
    name: "Aluminium Products",
    totalElements: 6,
    totalPages: 2,
    allProducts: [
      makeProduct(119, "Glass Aluminium Container", 200, 160, 5),
      makeProduct(120, "Muffin Cup Aluminium Container", 180, 145, 4),
      makeProduct(121, "Tea Cup Aluminium Container", 170, 135, 5),
      makeProduct(122, "Juice/Water/Glass Aluminium Container", 190, 155, 4),
      makeProduct(123, "Aluminium Partition Container", 210, 170, 5),
      makeProduct(124, "Aluminium Foil Roll", 250, 200, 4),
    ],
  },
  PCAT1005: {
    id: "PCAT1005",
    name: "Bags & Covers",
    totalElements: 2,
    totalPages: 1,
    allProducts: [
      makeProduct(133, "Garbage Bags", 120, 95, 4),
      makeProduct(139, "Zip Lock Cover", 100, 80, 5),
    ],
  },
  PCAT1006: {
    id: "PCAT1006",
    name: "Rubber Bands & Balloons",
    totalElements: 3,
    totalPages: 1,
    allProducts: [
      makeProduct(140, "Rubber Band Pack", 50, 40, 4),
      makeProduct(141, "Party Balloons", 80, 65, 5),
      makeProduct(142, "Heavy Duty Rubber Band", 60, 48, 4),
    ],
  },
  PCAT1007: {
    id: "PCAT1007",
    name: "Scrubber & Sponge",
    totalElements: 3,
    totalPages: 1,
    allProducts: [
      makeProduct(143, "Steel Scrubber", 40, 32, 5),
      makeProduct(144, "Kitchen Sponge", 35, 28, 4),
      makeProduct(145, "Scrub Pad", 45, 36, 4),
    ],
  },
  PCAT1008: {
    id: "PCAT1008",
    name: "Butter Paper & Sheet",
    totalElements: 4,
    totalPages: 1,
    allProducts: [
      makeProduct(146, "Butter Paper Roll", 90, 72, 5),
      makeProduct(147, "Grease Proof Sheet", 85, 68, 4),
      makeProduct(148, "Wax Paper Sheet", 95, 76, 4),
      makeProduct(149, "Baking Parchment Paper", 110, 88, 5),
    ],
  },
};

// ─────────────────────────────────────────────
// Sector to category mapping
// ─────────────────────────────────────────────
const SECTOR_CATEGORIES = {
  CORP: ["PCAT1001", "PCAT1003", "PCAT1002", "PCAT1004", "PCAT1005"],
  CATT: ["PCAT1001", "PCAT1002", "PCAT1003", "PCAT1008"],
  CLD: ["PCAT1001", "PCAT1002", "PCAT1004"],
  WED: ["PCAT1001", "PCAT1003", "PCAT1006"],
  REST: ["PCAT1001", "PCAT1002", "PCAT1003", "PCAT1004"],
  HOTEL: ["PCAT1001", "PCAT1002", "PCAT1005", "PCAT1008"],
  BIO: ["PCAT1003", "PCAT1007", "PCAT1008"],
  BLK: ["PCAT1001", "PCAT1002", "PCAT1003", "PCAT1004", "PCAT1005", "PCAT1006"],
  HOSP: ["PCAT1007", "PCAT1005", "PCAT1001"],
};

const SECTORS = [
  { id: 11, code: "CORP", name: "Corporate" },
  { id: 12, code: "CATT", name: "Cattering" },
  { id: 13, code: "CLD", name: "Cloud Kitchen" },
  { id: 14, code: "WED", name: "Wedding" },
  { id: 15, code: "REST", name: "Restaurants" },
  { id: 16, code: "HOTEL", name: "Hotel" },
  { id: 17, code: "BIO", name: "Bio" },
  { id: 18, code: "BLK", name: "Bulk Order" },
  { id: 19, code: "HOSP", name: "Hospital" },
];

// ─────────────────────────────────────────────
// Helper: paginate array
// ─────────────────────────────────────────────
const paginate = (arr, page, size) => {
  const start = page * size;
  return arr.slice(start, start + size);
};

const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

// ─────────────────────────────────────────────
// API 1: Browse All
// GET /api/catalog/browse-all?key=all&catPageNo=0&catPageSize=5&prdPageNo=0&prdPageSize=5
// ─────────────────────────────────────────────
export const fetchBrowseAll = async ({
  catPageNo = 0,
  catPageSize = 5,
  prdPageNo = 0,
  prdPageSize = 5,
} = {}) => {
  await delay();
  const allCatKeys = Object.keys(ALL_PRODUCTS);
  const paginatedCats = paginate(allCatKeys, catPageNo, catPageSize);
  return paginatedCats.map((catId) => {
    const cat = ALL_PRODUCTS[catId];
    const products = paginate(cat.allProducts, prdPageNo, prdPageSize);
    return {
      id: cat.id,
      name: cat.name,
      products: products.map((p) => ({ ...p, image: getImg(p.id) })),
      page: prdPageNo,
      size: prdPageSize,
      totalElements: cat.totalElements,
      totalPages: cat.totalPages,
      last: prdPageNo >= cat.totalPages - 1,
    };
  });
};

// ─────────────────────────────────────────────
// API 2: Arrow click — fetch more products for a category (browse-all context)
// GET /api/catalog/browse-all/{catId}/products?key=all&prdPageNo=0&prdPageSize=5
// ─────────────────────────────────────────────
export const fetchCategoryProducts = async (
  catId,
  { prdPageNo = 0, prdPageSize = 5 } = {},
) => {
  await delay();
  const cat = ALL_PRODUCTS[catId];
  if (!cat) throw new Error(`Category ${catId} not found`);
  const products = paginate(cat.allProducts, prdPageNo, prdPageSize);
  return {
    id: cat.id,
    name: cat.name,
    products: products.map((p) => ({ ...p, image: getImg(p.id) })),
    page: prdPageNo,
    size: prdPageSize,
    totalElements: cat.totalElements,
    totalPages: cat.totalPages,
    last: prdPageNo >= cat.totalPages - 1,
  };
};

// ─────────────────────────────────────────────
// API 3: Sector-wise products
// GET /api/catalog/sectors/{sectorCode}/products?catPageNo=0&catPageSize=5&prdPageNo=0&prdPageSize=5
// ─────────────────────────────────────────────
export const fetchSectorProducts = async (
  sectorCode,
  { catPageNo = 0, catPageSize = 5, prdPageNo = 0, prdPageSize = 5 } = {},
) => {
  await delay();
  const sector = SECTORS.find((s) => s.code === sectorCode);
  if (!sector) throw new Error(`Sector ${sectorCode} not found`);

  const sectorCatIds = SECTOR_CATEGORIES[sectorCode] || [];
  const totalCategories = sectorCatIds.length;
  const totalCategoryPages = Math.ceil(totalCategories / catPageSize);
  const paginatedCatIds = paginate(sectorCatIds, catPageNo, catPageSize);

  const categories = paginatedCatIds
    .map((catId) => {
      const cat = ALL_PRODUCTS[catId];
      if (!cat) return null;
      const products = paginate(cat.allProducts, prdPageNo, prdPageSize);
      return {
        id: cat.id,
        name: cat.name,
        products: products.map((p) => ({ ...p, image: getImg(p.id) })),
        page: prdPageNo,
        size: prdPageSize,
        totalElements: cat.totalElements,
        totalPages: cat.totalPages,
        last: prdPageNo >= cat.totalPages - 1,
      };
    })
    .filter(Boolean);

  return {
    sectorId: sector.id,
    sectorCode: sector.code,
    sectorName: sector.name,
    categories,
    categoryPage: catPageNo,
    catPageSize,
    totalCategories,
    totalCategoryPages,
    categoryLast: catPageNo >= totalCategoryPages - 1,
  };
};

// ─────────────────────────────────────────────
// API 4: Arrow click in sector catalog — fetch more products for a category within a sector
// GET /api/catalog/category/{catId}/products?sectorId={sectorId}&prdPageNo=0&pageSize=5
// ─────────────────────────────────────────────
export const fetchSectorCategoryProducts = async (
  catId,
  sectorId,
  { prdPageNo = 0, pageSize = 5 } = {},
) => {
  await delay();
  const cat = ALL_PRODUCTS[catId];
  if (!cat) throw new Error(`Category ${catId} not found`);
  const products = paginate(cat.allProducts, prdPageNo, pageSize);
  return {
    id: cat.id,
    name: cat.name,
    products: products.map((p) => ({ ...p, image: getImg(p.id) })),
    page: prdPageNo,
    size: pageSize,
    totalElements: cat.totalElements,
    totalPages: cat.totalPages,
    last: prdPageNo >= cat.totalPages - 1,
  };
};

// ─────────────────────────────────────────────
// Export sector list for navigation
// ─────────────────────────────────────────────
export const getSectors = () => SECTORS;
export const getProductCategories = () =>
  Object.values(ALL_PRODUCTS).map((c) => ({ id: c.id, name: c.name }));
