import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm hover:bg-[#FAECE1] transition-colors"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-card)",
      }}
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5 text-[#D98C45]" style={{ color: "var(--color-primary)" }} />
      ) : (
        <Sun className="h-5 w-5 text-[#E9A05F]" style={{ color: "var(--color-primary)" }} />
      )}
    </button>
  );
}
