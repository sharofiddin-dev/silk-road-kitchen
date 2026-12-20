import type { ImageSourcePropType } from 'react-native';

export const menuCategories = ['Asosiy taomlar', 'Pishiriqlar', 'Salatlar', 'Ichimliklar'] as const;

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: (typeof menuCategories)[number];
  priceUZS: number;
  preparationMinutes: number;
  image: { kind: 'generated'; label: string; source: ImageSourcePropType };
};

export const menuItems: MenuItem[] = [
  {
    id: 'palov', name: 'Palov', category: 'Asosiy taomlar',
    description: "Guruch, sabzi va go'sht bilan tayyorlanadigan an'anaviy o'zbek taomi.",
    priceUZS: 45000, preparationMinutes: 60,
    image: { kind: 'generated', label: 'Palovning namuna rasmi', source: require('../../assets/images/palov.png') },
  },
  {
    id: 'lagmon', name: "Lag'mon", category: 'Asosiy taomlar',
    description: "Cho'zma ugra, sabzavot va go'shtli qayla bilan tortiladigan taom.",
    priceUZS: 40000, preparationMinutes: 30,
    image: { kind: 'generated', label: "Lag'monning namuna rasmi", source: require('../../assets/images/lagmon.png') },
  },
  {
    id: 'somsa', name: 'Somsa', category: 'Pishiriqlar',
    description: "Go'sht va piyozli masalliq solingan, qizarib pishgan xamirli pishiriq.",
    priceUZS: 12000, preparationMinutes: 25,
    image: { kind: 'generated', label: 'Somsaning namuna rasmi', source: require('../../assets/images/somsa.png') },
  },
  {
    id: 'achchiq-chuchuk', name: 'Achchiq-chuchuk', category: 'Salatlar',
    description: "Yupqa to'g'ralgan pomidor va piyozdan tayyorlangan salat.",
    priceUZS: 20000, preparationMinutes: 10,
    image: { kind: 'generated', label: 'Achchiq-chuchukning namuna rasmi', source: require('../../assets/images/achchiq-chuchuk.png') },
  },
  {
    id: 'suzma', name: 'Suzma', category: 'Salatlar',
    description: "Suzilgan qatiq va ko'katlar bilan dasturxonga tortiladigan yegulik.",
    priceUZS: 15000, preparationMinutes: 5,
    image: { kind: 'generated', label: 'Suzmaning namuna rasmi', source: require('../../assets/images/suzma.png') },
  },
  {
    id: 'kok-choy', name: "Ko'k choy", category: 'Ichimliklar',
    description: "Choynakda damlangan issiq ko'k choy.",
    priceUZS: 8000, preparationMinutes: 5,
    image: { kind: 'generated', label: "Ko'k choyning namuna rasmi", source: require('../../assets/images/kok-choy.png') },
  },
];

export function findMenuItem(id: string | undefined) {
  return menuItems.find((item) => item.id === id);
}
