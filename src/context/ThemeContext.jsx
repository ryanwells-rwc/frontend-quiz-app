import {createContext, useState} from "react";

export const ThemeContext = createContext(null);

const getInitialTheme = () => {
  // 1. Check local storage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  // 2. Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  // 3. Fallback default
  return 'light';
};

export function ThemeProvider({children}) {
  const [theme, setTheme] = useState(getInitialTheme);

  return <ThemeContext.Provider value={{}}>{children}</ThemeContext.Provider>;
}