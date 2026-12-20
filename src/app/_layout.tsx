import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { colors } from '../theme';
import { BookingDraftProvider } from '../state/booking-draft';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <BookingDraftProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="booking" />
        <Stack.Screen name="preorder" />
        <Stack.Screen name="dish/[id]" />
        <Stack.Screen name="+not-found" />
      </Stack>
      </BookingDraftProvider>
    </SafeAreaProvider>
  );
}
