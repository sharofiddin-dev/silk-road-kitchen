import { menuCatalog } from '../data/catalog';

export type SelectedDish = { menuItemId: string; quantity: number };
export type OrderItem = SelectedDish & {
  name: string; unitPriceUZS: number; preparationMinutes: number; subtotalUZS: number;
};
export type PreOrder = {
  id: string; bookingId: string; items: OrderItem[]; totalUZS: number; cookingStart: string;
};
export type KitchenTicket = {
  bookingReference: string; arrival: string; cookingStart: string;
  items: { name: string; quantity: number }[];
};
export type PricedSelection = { items: OrderItem[]; totalUZS: number; error?: string };

export function priceSelection(selection: readonly SelectedDish[]): PricedSelection {
  const items: OrderItem[] = [];
  const seen = new Set<string>();
  let totalUZS = 0;
  for (const row of selection) {
    const dish = menuCatalog.find((item) => item.id === row.menuItemId);
    if (!dish || seen.has(row.menuItemId) || !Number.isSafeInteger(row.quantity) || row.quantity <= 0) {
      return { items: [], totalUZS: 0, error: 'Select a valid dish and quantity.' };
    }
    const subtotalUZS = dish.priceUZS * row.quantity;
    totalUZS += subtotalUZS;
    if (!Number.isSafeInteger(subtotalUZS) || !Number.isSafeInteger(totalUZS)) {
      return { items: [], totalUZS: 0, error: 'The selected quantities are too large.' };
    }
    seen.add(row.menuItemId);
    items.push({ menuItemId: dish.id, name: dish.name, quantity: row.quantity,
      unitPriceUZS: dish.priceUZS, preparationMinutes: dish.preparationMinutes, subtotalUZS });
  }
  return { items, totalUZS };
}

export function canPreOrder(arrival: Date, now = new Date()): boolean {
  return Number.isFinite(arrival.getTime()) && arrival.getTime() - now.getTime() >= 120 * 60 * 1000;
}

export function preparePreOrder(bookingId: string, selection: readonly SelectedDish[], arrival: Date, now: Date): { order?: PreOrder; error?: string } {
  const priced = priceSelection(selection);
  if (priced.error) return { error: priced.error };
  if (!priced.items.length) return {};
  if (!canPreOrder(arrival, now)) return { error: 'Pre-orders require at least 2 hours of notice. Change the time or confirm without food.' };
  const longestMinutes = Math.max(...priced.items.map((item) => item.preparationMinutes));
  return { order: { id: `preorder-${bookingId}`, bookingId, items: priced.items, totalUZS: priced.totalUZS,
    cookingStart: new Date(arrival.getTime() - longestMinutes * 60 * 1000).toISOString() } };
}
