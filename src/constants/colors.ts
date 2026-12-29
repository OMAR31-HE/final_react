export type ThemeMode = 'light' | 'dark';

export const accentColors = ['#3390EC', '#31A24C', '#8E5BD9', '#E5588A', '#E8833A'];

const lightColors = {
  background: '#FFFFFF',
  chatBackground: '#D6E4EE',
  text: '#000000',
  textSecondary: '#8A9198',
  border: '#DADFE3',
  bubbleIn: '#FFFFFF',
  bubbleOut: '#EFFFDE',
  bubbleOutTime: '#4E9A4A',
  danger: '#E53935',
};

const darkColors: typeof lightColors = {
  background: '#1D2733',
  chatBackground: '#0E1621',
  text: '#FFFFFF',
  textSecondary: '#8C9AA8',
  border: '#33404E',
  bubbleIn: '#212D3B',
  bubbleOut: '#3E618A',
  bubbleOutTime: '#A9C6E3',
  danger: '#FF6B66',
};

// Returns all the colors of the app for the chosen theme and accent color.
export function getColors(mode: ThemeMode, accent: string) {
  if (mode === 'dark') {
    return { ...darkColors, accent, header: '#242F3D' };
  }
  return { ...lightColors, accent, header: accent };
}
