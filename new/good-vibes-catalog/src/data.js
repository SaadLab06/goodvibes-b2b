// Exact Good Vibes CBD catalog, pulled live from b2b.good-vibes.info/api/products
// (type === "CBD"). Regenerate with scratchpad/gen.mjs against products.txt.
import PRODUCTS from './products.json';

export const CATEGORIES = [
  'Indoor', 'Glasshouse-Lamps', 'Glasshouse', 'Greenhouse',
  'Outdoor', 'Kief', 'Small Buds', 'Trim',
];

export const LOTS = PRODUCTS.map((p, i) => ({ id: i, ...p }));
