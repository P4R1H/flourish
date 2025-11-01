import { darkColors, lightColors, ThemeColors } from './colors';
import { spacing } from './spacing';
import { typography, Typography } from './typography';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface AppTheme {
  colors: ThemeColors;
  typography: Typography;
  spacing: typeof spacing;
}

export const lightTheme: AppTheme = {
  colors: lightColors,
  typography,
  spacing,
};

export const darkTheme: AppTheme = {
  colors: darkColors,
  typography,
  spacing,
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};

export const getTheme = (mode: ThemeMode, systemScheme: 'light' | 'dark'): AppTheme => {
  if (mode === 'auto') {
    return systemScheme === 'dark' ? darkTheme : lightTheme;
  }

  return mode === 'dark' ? darkTheme : lightTheme;
};
