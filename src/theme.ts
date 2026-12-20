import { Platform } from 'react-native';

export const colors = {
  background: '#FFF8ED',
  primary: '#184D3B',
  text: '#182D24',
  muted: '#526258',
  border: '#DBE2D7',
  soft: '#EDF1E6',
  white: '#FFFFFF',
};

export const headingFont = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
});
