import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, TrendingUp, Newspaper, BookOpen, Search } from "lucide-react";

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Newspaper, label: "News", path: "#news" },
    { icon: TrendingUp, label: "Markets", path: "#markets" },
    { icon: BookOpen, label: "Guides", path: "#guides" },
    { icon: Search, label: "Search", path: "#search" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md md:hidden"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--color-card)",
      }}
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.label}
              to={item.path}
              className="flex cursor-pointer flex-col items-center gap-1 px-3 py-2.5 transition-all"
              style={{
                color: active ? "var(--color-primary)" : "var(--color-text-secondary)",
              }}
            >
              <div className="relative">
                <item.icon
                  className={`h-5 w-5 transition-transform ${active ? "scale-110" : ""}`}
                  strokeWidth={active ? 2.5 : 2}
                />
                {active && (
                  <div
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  />
                )}
              </div>
              <span
                className={`text-xs transition-all ${active ? "font-semibold" : "font-medium"}`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Safe area for devices with notch/home indicator */}
      <div className="h-[env(safe-area-inset-bottom)]" style={{ backgroundColor: "var(--color-card)" }} />
    </nav>
  );
}
