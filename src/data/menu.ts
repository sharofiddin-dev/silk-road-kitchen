import type { ImageSourcePropType } from 'react-native';
import { menuCatalog, type MenuDish } from './catalog';
export { menuCategories } from './catalog';

export type MenuItem = MenuDish & { image: { kind: 'generated'; label: string; source: ImageSourcePropType } };
const images: Record<string, ImageSourcePropType> = {
  palov: require('../../assets/images/palov.jpg'),
  lagmon: require('../../assets/images/lagmon.jpg'),
  somsa: require('../../assets/images/somsa.jpg'),
  'achchiq-chuchuk': require('../../assets/images/achchiq-chuchuk.jpg'),
  suzma: require('../../assets/images/suzma.jpg'),
  'kok-choy': require('../../assets/images/kok-choy.jpg'),
};
export const menuItems: MenuItem[] = menuCatalog.map(dish => ({ ...dish,
  image: { kind: 'generated', label: dish.name + ' - sample image', source: images[dish.id] },
}));
export function findMenuItem(id: string | undefined) {
  return menuItems.find(item => item.id === id);
}
