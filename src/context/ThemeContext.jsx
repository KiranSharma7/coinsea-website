import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Read theme that was already set by the inline script in index.html
    const currentTheme = document.documentElement.getAttribute("data-theme");
    if (currentTheme) {
      return currentTheme;
    }

    // Fallback logic (should rarely be needed due to inline script)
    try {
      const savedTheme = localStorage.getItem("coinsae-theme");
      if (savedTheme) {
        return savedTheme;
      }
    } catch (e) {
      // localStorage might be blocked
    }

    // Check system preference
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  });

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute("data-theme", theme);
    // Save to localStorage
    try {
      localStorage.setItem("coinsae-theme", theme);
    } catch (e) {
      // localStorage might be blocked in some browsers/modes
      console.warn("Failed to save theme preference:", e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

