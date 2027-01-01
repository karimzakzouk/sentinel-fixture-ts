export const CATALOG = {
  "SKU-1": { name: "Widget", price: 1000 },
  "SKU-2": { name: "Gadget", price: 2500 },
};

export function calculateTotal(items, catalog = CATALOG) {
  let total = 0;
  for (const entry of items) {
    const item = catalog[entry.sku];
    if (!item) {
      continue;
    }
    total += item.price * (entry.qty ?? 1);
  }
  return total;
}
