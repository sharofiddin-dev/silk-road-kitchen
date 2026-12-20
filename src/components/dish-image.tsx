import { Image, type ImageSourcePropType, StyleSheet } from 'react-native';

type Props = { label: string; source: ImageSourcePropType; large?: boolean };

export function DishImage({ label, source, large = false }: Props) {
  return (
    <Image source={source} accessible accessibilityLabel={label}
      resizeMode="cover" style={[styles.image, large && styles.large]} />
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', aspectRatio: 1.5, borderRadius: 18 },
  large: { borderRadius: 24 },
});
