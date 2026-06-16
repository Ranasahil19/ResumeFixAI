import React, {createContext, useMemo, useState} from 'react';
import {useColorScheme} from 'react-native';
import {darkColors, lightColors} from './colors';

export const ThemeContext = createContext({
  colors: darkColors,
  isDark: true,
  toggleTheme: () => {},
});

export function ThemeProvider({children}) {
  const scheme = useColorScheme();
  const [override, setOverride] = useState(null);
  const isDark = override ? override === 'dark' : scheme !== 'light';
  
  const value = useMemo(
    () => ({
      colors: isDark ? darkColors : lightColors,
      isDark,
      toggleTheme: () => setOverride(prev => (prev === 'dark' ? 'light' : 'dark')),
    }),
    [isDark],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
