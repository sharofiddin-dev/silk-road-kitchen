import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '../../components/action-button';
import { DishImage } from '../../components/dish-image';
import { Screen } from '../../components/screen';
import { findMenuItem, menuItems } from '../../data/menu';
import { colors, headingFont } from '../../theme';
import { formatPrice } from '../../utils/format-price';

export function generateStaticParams() {
  return menuItems.map((item) => ({ id: item.id }));
}

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const item = findMenuItem(id);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/menu');
  }

  if (!item) {
    return (
      <Screen>
        <Text accessibilityRole="header" style={styles.title}>Taom topilmadi</Text>
        <Text style={styles.description}>Bu taom menyuda mavjud emas. Boshqa taomni tanlang.</Text>
        <ActionButton label="Menyuga qaytish" onPress={() => router.replace('/menu')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <ActionButton secondary label="Orqaga" onPress={goBack} />
      <DishImage large source={item.image.source} label={item.image.label} />
      <View style={styles.heading}>
        <Text style={styles.category}>{item.category}</Text>
        <Text accessibilityRole="header" style={styles.title}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.priceUZS)}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.preparation}>
        <Text style={styles.preparationText}>Tayyorlash vaqti: {item.preparationMinutes} daqiqa</Text>
      </View>
      <Text style={styles.note}>Narx va tayyorlash vaqti namuna sifatida berilgan.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 12 },
  category: { color: colors.muted, fontSize: 16 },
  title: { color: colors.primary, fontFamily: headingFont, fontSize: 36 },
  price: { color: colors.primary, fontSize: 24, fontWeight: '600' },
  description: { color: colors.text, fontSize: 18, lineHeight: 29 },
  preparation: { backgroundColor: colors.soft, padding: 20, borderRadius: 18 },
  preparationText: { color: colors.primary, fontSize: 17, lineHeight: 26 },
  note: { color: colors.muted, fontSize: 16, lineHeight: 25 },
});
