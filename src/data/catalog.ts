export const menuCategories = ['Asosiy taomlar', 'Pishiriqlar', 'Salatlar', 'Ichimliklar'] as const;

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
    id: 'palov', name: 'Palov', category: 'Asosiy taomlar',
    description: "Guruch, sabzi va go'sht bilan tayyorlanadigan an'anaviy o'zbek taomi.",
    priceUZS: 45000, preparationMinutes: 60,
  },
  {
    id: 'lagmon', name: "Lag'mon", category: 'Asosiy taomlar',
    description: "Cho'zma ugra, sabzavot va go'shtli qayla bilan tortiladigan taom.",
    priceUZS: 40000, preparationMinutes: 30,
  },
  {
    id: 'somsa', name: 'Somsa', category: 'Pishiriqlar',
    description: "Go'sht va piyozli masalliq solingan, qizarib pishgan xamirli pishiriq.",
    priceUZS: 12000, preparationMinutes: 25,
  },
  {
    id: 'achchiq-chuchuk', name: 'Achchiq-chuchuk', category: 'Salatlar',
    description: "Yupqa to'g'ralgan pomidor va piyozdan tayyorlangan salat.",
    priceUZS: 20000, preparationMinutes: 10,
  },
  {
    id: 'suzma', name: 'Suzma', category: 'Salatlar',
    description: "Suzilgan qatiq va ko'katlar bilan dasturxonga tortiladigan yegulik.",
    priceUZS: 15000, preparationMinutes: 5,
  },
  {
    id: 'kok-choy', name: "Ko'k choy", category: 'Ichimliklar',
    description: "Choynakda damlangan issiq ko'k choy.",
    priceUZS: 8000, preparationMinutes: 5,
  },
];

export function findMenuDish(id: string | undefined) {
  return menuCatalog.find((item) => item.id === id);
}
