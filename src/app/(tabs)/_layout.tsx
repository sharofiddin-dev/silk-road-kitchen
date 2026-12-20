import { Tabs } from 'expo-router';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../../theme';

const tabs = [
  { name: 'index', title: 'Bosh sahifa', icon: '⌂' },
  { name: 'menu', title: 'Menyu', icon: '☰' },
  { name: 'bookings', title: 'Buyurtmalarim', icon: '▤' },
];

export default function TabLayout() {
  const { fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarLabelPosition: 'below-icon',
      tabBarHideOnKeyboard: true,
      tabBarItemStyle: { paddingVertical: 6 },
      tabBarStyle: {
        backgroundColor: colors.background,
        borderTopColor: colors.border,
        height: Math.max(76, 54 + 30 * fontScale) + insets.bottom,
      },
    }}>
      {tabs.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{
          title: tab.title,
          tabBarAccessibilityLabel: tab.title,
          tabBarIcon: ({ color }) => (
            <Text accessible={false} style={{ color, fontSize: 24 }} allowFontScaling={false}>{tab.icon}</Text>
          ),
          tabBarLabel: ({ color, focused }) => (
            <Text style={[styles.label, { color, fontWeight: focused ? '700' : '400' }]}>
              {tab.title}
            </Text>
          ),
        }} />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 12, textAlign: 'center', flexShrink: 1, paddingHorizontal: 2 },
});
