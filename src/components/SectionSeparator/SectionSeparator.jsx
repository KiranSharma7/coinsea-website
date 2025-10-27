import React from "react";

export default function SectionSeparator() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="py-4">
        <svg
          width="100%"
          height="9"
          viewBox="0 0 1400 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block"
          style={{ color: "var(--color-border)" }}
        >
          <line y1="0.5" x2="1400" y2="0.5" stroke="currentColor"></line>
          <line x1="20" y1="4.5" x2="1380" y2="4.5" stroke="currentColor"></line>
          <line x1="40" y1="8.5" x2="1360" y2="8.5" stroke="currentColor"></line>
        </svg>
      </div>
    </div>
  );
}
