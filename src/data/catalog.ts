export const menuCategories = ['Main dishes', 'Pastries', 'Salads', 'Drinks'] as const;

export type MenuDish = {
  id: string;
  name: string;
  description: string;
  category: (typeof menuCategories)[number];
  priceUZS: number;
  preparationMinutes: number;
};

export const menuCatalog: MenuDish[] = [
  {
    id: 'palov', name: 'Palov', category: 'Main dishes',
    description: "Traditional Uzbek rice cooked with carrots and tender meat.",
    priceUZS: 45000, preparationMinutes: 60,
  },
  {
    id: 'lagmon', name: "Lag'mon", category: 'Main dishes',
    description: "Hand-pulled noodles served with vegetables and a rich meat sauce.",
    priceUZS: 40000, preparationMinutes: 30,
  },
  {
    id: 'somsa', name: 'Somsa', category: 'Pastries',
    description: "Golden, flaky pastry filled with meat and onions.",
    priceUZS: 12000, preparationMinutes: 25,
  },
  {
    id: 'achchiq-chuchuk', name: 'Achchiq-chuchuk', category: 'Salads',
    description: "A fresh salad of thinly sliced tomatoes and onions.",
    priceUZS: 20000, preparationMinutes: 10,
  },
  {
    id: 'suzma', name: 'Suzma', category: 'Salads',
    description: "Thick strained yoghurt served with fresh herbs.",
    priceUZS: 15000, preparationMinutes: 5,
  },
  {
    id: 'kok-choy', name: "Ko'k choy", category: 'Drinks',
    description: "Freshly brewed hot green tea served in a teapot.",
    priceUZS: 8000, preparationMinutes: 5,
  },
];

export function findMenuDish(id: string | undefined) {
  return menuCatalog.find((item) => item.id === id);
}
