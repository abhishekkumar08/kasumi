import { createContext } from "react";

export const ThemeContext = createContext({
  theme: "light",
  isDark: false,
  /** @param {"light" | "dark"} _theme */
  setTheme: (_theme) => {},
  toggleTheme: () => {},
});
