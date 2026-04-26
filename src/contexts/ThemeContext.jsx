/**
 * src/contexts/ThemeContext.jsx
 *
 * Provides a global theme context for the NIS Units app.
 * Supported themes: dark | light | ocean | forest
 * The selected theme is persisted in localStorage.
 */

import { createContext, useContext, useEffect, useState } from "react";

export const THEMES = [
  {
    id: "dark",
    label: "Dark",
    icon: "🌙",
    description: "Glassmorphism dark",
  },
  {
    id: "light",
    label: "Light",
    icon: "☀️",
    description: "Clean light mode",
  },
  {
    id: "ocean",
    label: "Ocean",
    icon: "🌊",
    description: "Deep blue tones",
  },
  {
    id: "forest",
    label: "Forest",
    icon: "🌿",
    description: "Earthy green palette",
  },
];

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("nis-theme") || "dark";
  });

  useEffect(() => {
    // Remove all theme classes from <html>
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("nis-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
