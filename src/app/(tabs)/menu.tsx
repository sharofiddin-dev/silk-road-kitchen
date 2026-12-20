import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { DishImage } from '../../components/dish-image';
import { Screen } from '../../components/screen';
import { menuCategories, menuItems } from '../../data/menu';
import { colors, headingFont } from '../../theme';
import { formatPrice } from '../../utils/format-price';

export default function MenuScreen() {
  return (
    <Screen>
      <View style={styles.introduction}>
        <Text style={styles.brand}>SILK ROAD KITCHEN</Text>
        <Text accessibilityRole="header" style={styles.title}>Menyu</Text>
        <Text style={styles.note}>Dasturxon uchun bir tanlov. Narxlar namuna sifatida berilgan.</Text>
      </View>

      {menuCategories.map((category) => (
        <View key={category} style={styles.section}>
          <Text accessibilityRole="header" style={styles.category}>{category}</Text>
          {menuItems.filter((item) => item.category === category).map((item) => (
            <Link key={item.id} href={{ pathname: '/dish/[id]', params: { id: item.id } }} asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={`${item.name}, ${formatPrice(item.priceUZS)}. Tafsilotlarni ko'rish`}
                style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
                <DishImage source={item.image.source} label={item.image.label} />
                <View style={styles.cardText}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>{formatPrice(item.priceUZS)}</Text>
                </View>
                <Text style={styles.details}>Tafsilotlarni ko'rish →</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  introduction: { gap: 12 },
  brand: { color: colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  title: { color: colors.primary, fontFamily: headingFont, fontSize: 42 },
  note: { color: colors.muted, fontSize: 16, lineHeight: 25 },
  section: { gap: 14 },
  category: { color: colors.text, fontFamily: headingFont, fontSize: 26 },
  card: {
    backgroundColor: colors.white, borderColor: colors.border, borderWidth: 1,
    borderRadius: 24, padding: 16, gap: 16, minHeight: 56,
  },
  pressed: { opacity: 0.75 },
  cardText: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 12 },
  name: { color: colors.text, fontSize: 20, fontWeight: '600', flexGrow: 1, flexShrink: 1 },
  price: { color: colors.primary, fontSize: 18, fontWeight: '600' },
  details: { color: colors.muted, fontSize: 16 },
});
