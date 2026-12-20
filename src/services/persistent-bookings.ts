import AsyncStorage from '@react-native-async-storage/async-storage';
import { createPersistentBookingStore } from './booking-storage';

export const persistentBookings = createPersistentBookingStore({
  getItem: key => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
});
