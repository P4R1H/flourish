import { useColorScheme } from 'react-native';
import { ThemeMode, getTheme, darkTheme } from '../theme/theme';

// Temporary user preference placeholder until user store is implemented.
let currentThemePreference: ThemeMode = 'auto';

export const setThemePreference = (mode: ThemeMode) => {
  currentThemePreference = mode;
};

export const useTheme = () => {
  const systemScheme = useColorScheme() ?? 'light';
  const themeMode = currentThemePreference;
  const theme = getTheme(themeMode, systemScheme === 'dark' ? 'dark' : 'light');

  return {
    ...theme,
    isDark: theme === darkTheme,
    mode: themeMode,
  };
};
