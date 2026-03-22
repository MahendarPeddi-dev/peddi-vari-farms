// ─── Mock Product Data ─────────────────────────────────────────
// Each product uses a free placeholder image from picsum with a seed.
// Replace image URLs with real photos when available.

export const categories = [
  { id: "all",        label: "All",        labelTe: "అన్నీ",         emoji: "🌾" },
  { id: "vegetables", label: "Vegetables", labelTe: "కూరగాయలు",      emoji: "🥬" },
  { id: "fruits",     label: "Fruits",     labelTe: "పండ్లు",        emoji: "🍇" },
  { id: "eggs",       label: "Eggs",       labelTe: "గుడ్లు",        emoji: "🥚" },
  { id: "poultry",    label: "Poultry",    labelTe: "కోళ్లు",        emoji: "🐔" },
  { id: "meat",       label: "Meat",       labelTe: "మాంసం",         emoji: "🥩" },
  { id: "spices",     label: "Spices",     labelTe: "మసాలాలు",       emoji: "🌶️" },
];

export const products = [
  // ── Vegetables ─────────────────────────────────────────────────
  {
    id: 1, category: "vegetables",
    name: "Fresh Tomatoes", nameTe: "తాజా టమాటాలు",
    price: 40, unit: "per kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80",
    badge: "Farm Fresh", inStock: true,
  },
  {
    id: 2, category: "vegetables",
    name: "Bottle Gourd", nameTe: "సొర కాయ",
    price: 30, unit: "per piece",
    image: "https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?w=400&q=80",
    badge: null, inStock: true,
  },
  {
    id: 3, category: "vegetables",
    name: "Brinjal", nameTe: "వంకాయ",
    price: 35, unit: "per kg",
    image: "https://images.unsplash.com/photo-1659952870090-4eedfedde45a?w=400&q=80",
    badge: "Organic", inStock: true,
  },
  {
    id: 4, category: "vegetables",
    name: "Ladies Finger", nameTe: "బెండకాయ",
    price: 50, unit: "per kg",
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=400&q=80",
    badge: null, inStock: true,
  },
  // ── Fruits ─────────────────────────────────────────────────────
  {
    id: 5, category: "fruits",
    name: "Papaya", nameTe: "బొప్పాయి",
    price: 60, unit: "per piece",
    image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400&q=80",
    badge: "Seasonal", inStock: true,
  },
  {
    id: 6, category: "fruits",
    name: "Banana Bunch", nameTe: "అరటిపండు",
    price: 45, unit: "per dozen",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&q=80",
    badge: "Farm Fresh", inStock: true,
  },
  {
    id: 7, category: "fruits",
    name: "Guava", nameTe: "జామపండు",
    price: 55, unit: "per kg",
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?w=400&q=80",
    badge: null, inStock: true,
  },
  // ── Eggs ───────────────────────────────────────────────────────
  {
    id: 8, category: "eggs",
    name: "Country Eggs", nameTe: "నాటు గుడ్లు",
    price: 120, unit: "per dozen",
    image: "https://images.unsplash.com/photo-1491524062933-cb0289261700?w=400&q=80",
    badge: "Free Range", inStock: true,
  },
  {
    id: 9, category: "eggs",
    name: "Duck Eggs", nameTe: "బాతు గుడ్లు",
    price: 150, unit: "per dozen",
    image: "https://images.unsplash.com/photo-1569127959161-2b1297b2d9a6?w=400&q=80",
    badge: "Rare", inStock: true,
  },
  // ── Poultry ────────────────────────────────────────────────────
  {
    id: 10, category: "poultry",
    name: "Country Chicken", nameTe: "నాటు కోడి",
    price: 550, unit: "per kg",
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&q=80",
    badge: "Farm Raised", inStock: true,
  },
  {
    id: 11, category: "poultry",
    name: "Turkey", nameTe: "టర్కీ",
    price: 450, unit: "per kg",
    image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400&q=80",
    badge: null, inStock: false,
  },
  // ── Meat ───────────────────────────────────────────────────────
  {
    id: 12, category: "meat",
    name: "Mutton", nameTe: "మటన్",
    price: 750, unit: "per kg",
    image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400&q=80",
    badge: "Fresh Cut", inStock: true,
  },
  {
    id: 13, category: "meat",
    name: "Pork", nameTe: "పందికోడి",
    price: 400, unit: "per kg",
    image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400&q=80",
    badge: null, inStock: true,
  },
  // ── Spices ─────────────────────────────────────────────────────
  {
    id: 14, category: "spices",
    name: "Red Chilli Powder", nameTe: "ఎర్ర మిరప పొడి",
    price: 200, unit: "per 500g",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
    badge: "Stone Ground", inStock: true,
  },
  {
    id: 15, category: "spices",
    name: "Turmeric Powder", nameTe: "పసుపు పొడి",
    price: 180, unit: "per 500g",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80",
    badge: "Pure", inStock: true,
  },
  {
    id: 16, category: "spices",
    name: "Coriander Seeds", nameTe: "ధనియాలు",
    price: 120, unit: "per 500g",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=400&q=80",
    badge: null, inStock: true,
  },
];
