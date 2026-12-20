import { Image, type ImageSourcePropType, StyleSheet } from 'react-native';

type Props = { label: string; source: ImageSourcePropType; large?: boolean };

export function DishImage({ label, source, large = false }: Props) {
  return (
    <Image source={source} accessible accessibilityLabel={label}
      resizeMode="cover" style={[styles.image, large && styles.large]} />
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 156, borderRadius: 18 },
  large: { height: 240, borderRadius: 24 },
});
