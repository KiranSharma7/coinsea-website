import React from "react";

// Base Skeleton component with shimmer animation
export function Skeleton({ className = "", width, height, circle = false }) {
  return (
    <div
      className={`animate-pulse ${circle ? "rounded-full" : "rounded"} ${className}`}
      style={{
        width: width || "100%",
        height: height || "1rem",
        backgroundColor: "var(--color-card-alt)",
        backgroundImage: "linear-gradient(90deg, transparent, var(--color-background), transparent)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s infinite",
      }}
    />
  );
}

// Article Card Skeleton
export function ArticleCardSkeleton() {
  return (
    <article
      className="overflow-hidden rounded-xl border shadow-sm"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
    >
      {/* Image skeleton */}
      <Skeleton height="12rem" className="w-full" />

      <div className="p-4">
        {/* Category badge skeleton */}
        <Skeleton width="80px" height="24px" className="mb-3" />

        {/* Title skeleton */}
        <Skeleton height="1.5rem" className="mb-2 w-full" />
        <Skeleton height="1.5rem" className="mb-3 w-3/4" />

        {/* Excerpt skeleton */}
        <Skeleton height="1rem" className="mb-1 w-full" />
        <Skeleton height="1rem" className="mb-3 w-5/6" />

        {/* Meta info skeleton */}
        <div className="flex items-center gap-3">
          <Skeleton width="60px" height="0.875rem" />
          <Skeleton width="80px" height="0.875rem" />
        </div>
      </div>
    </article>
  );
}

// Crypto Card Skeleton (for MarketOverview)
export function CryptoCardSkeleton() {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <Skeleton circle width="40px" height="40px" />
        <div>
          <Skeleton width="80px" height="1rem" className="mb-2" />
          <Skeleton width="50px" height="0.875rem" />
        </div>
      </div>
      <div className="text-right">
        <Skeleton width="100px" height="1rem" className="mb-2 ml-auto" />
        <Skeleton width="60px" height="0.875rem" className="ml-auto" />
      </div>
    </div>
  );
}

// Table Row Skeleton
export function TableRowSkeleton() {
  return (
    <tr className="transition-colors" style={{ backgroundColor: "var(--color-card)" }}>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Skeleton circle width="24px" height="24px" />
          <div>
            <Skeleton width="80px" height="1rem" className="mb-1" />
            <Skeleton width="40px" height="0.75rem" />
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <Skeleton width="80px" height="1rem" />
      </td>
      <td className="px-4 py-3">
        <Skeleton width="60px" height="1.5rem" />
      </td>
      <td className="px-4 py-3">
        <Skeleton width="60px" height="1.5rem" />
      </td>
      <td className="px-4 py-3">
        <Skeleton width="112px" height="32px" />
      </td>
      <td className="px-4 py-3 text-right">
        <Skeleton width="60px" height="30px" className="ml-auto" />
      </td>
    </tr>
  );
}

// Featured Article Skeleton
export function FeaturedArticleSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl border shadow-sm"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
    >
      <Skeleton height="20rem" className="w-full" />
      <div className="p-6">
        <Skeleton width="100px" height="24px" className="mb-4" />
        <Skeleton height="2rem" className="mb-2 w-full" />
        <Skeleton height="2rem" className="mb-4 w-2/3" />
        <Skeleton height="1rem" className="mb-2 w-full" />
        <Skeleton height="1rem" className="mb-4 w-4/5" />
        <div className="flex items-center gap-4">
          <Skeleton width="80px" height="0.875rem" />
          <Skeleton width="100px" height="0.875rem" />
        </div>
      </div>
    </div>
  );
}

// List Item Skeleton
export function ListItemSkeleton() {
  return (
    <div className="flex items-start gap-3 p-3">
      <Skeleton width="80px" height="60px" />
      <div className="flex-1">
        <Skeleton height="1rem" className="mb-2 w-full" />
        <Skeleton height="1rem" className="mb-2 w-3/4" />
        <Skeleton width="70px" height="0.75rem" />
      </div>
    </div>
  );
}

// Chart Skeleton
export function ChartSkeleton({ height = "256px" }) {
  return (
    <div
      className="rounded-xl border p-4"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)", height }}
    >
      <div className="mb-4 flex items-center justify-between">
        <Skeleton width="120px" height="1.5rem" />
        <Skeleton width="80px" height="2rem" />
      </div>
      <div className="flex h-full items-end justify-around gap-2 pb-4">
        {[60, 80, 50, 90, 70, 85, 65, 75].map((h, i) => (
          <Skeleton key={i} width="30px" height={`${h}%`} />
        ))}
      </div>
    </div>
  );
}

// Text Block Skeleton
export function TextBlockSkeleton({ lines = 3 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height="1rem"
          className={i === lines - 1 ? "w-2/3" : "w-full"}
        />
      ))}
    </div>
  );
}

// Grid Skeleton (for multiple items)
export function GridSkeleton({ count = 6, Component = ArticleCardSkeleton, columns = 3 }) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={`grid gap-6 ${gridCols[columns] || gridCols[3]}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  );
}

// Hero Trending Skeleton
export function HeroTrendingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Hero Article Skeleton */}
      <div className="lg:col-span-2">
        <div
          className="overflow-hidden rounded-xl border shadow-sm"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
        >
          <div className="relative">
            <Skeleton height="22rem" className="w-full" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <Skeleton width="120px" height="28px" className="mb-3" />
              <Skeleton height="2rem" className="mb-2 w-full" />
              <Skeleton height="2rem" className="w-3/4" />
            </div>
          </div>
        </div>

        {/* Sub Articles */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex gap-4 rounded-lg border p-4"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
            >
              <Skeleton width="112px" height="96px" className="flex-shrink-0 rounded-md" />
              <div className="flex-1">
                <Skeleton width="80px" height="20px" className="mb-2" />
                <Skeleton height="1rem" className="mb-1 w-full" />
                <Skeleton height="1rem" className="mb-1 w-full" />
                <Skeleton height="1rem" className="w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Sidebar Skeleton */}
      <aside className="lg:col-span-1">
        <div
          className="rounded-xl border p-4 shadow-sm"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
        >
          <Skeleton width="100px" height="1rem" className="mb-3" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <Skeleton circle width="24px" height="24px" className="flex-shrink-0" />
                <div className="flex-1">
                  <Skeleton height="1rem" className="mb-1 w-full" />
                  <Skeleton width="60px" height="0.75rem" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

// Blog/News Card Skeleton (4-column grid)
export function BlogCardSkeleton() {
  return (
    <div
      className="flex h-full flex-col overflow-hidden"
      style={{ backgroundColor: "var(--color-card-alt)" }}
    >
      <Skeleton height="250px" className="w-full" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between">
          <Skeleton width="80px" height="16px" />
          <Skeleton width="50px" height="12px" />
        </div>
        <Skeleton height="1.125rem" className="mb-1 w-full" />
        <Skeleton height="1.125rem" className="mb-1 w-full" />
        <Skeleton height="1.125rem" className="w-3/4" />
      </div>
    </div>
  );
}

// Altcoins Skeleton
export function AltcoinsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Hero Skeleton */}
      <div
        className="overflow-hidden border"
        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
      >
        <div className="grid md:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col items-center justify-center p-8">
            <div className="w-full space-y-4">
              <Skeleton width="150px" height="14px" />
              <Skeleton height="2.25rem" className="mb-2 w-full" />
              <Skeleton height="2.25rem" className="w-4/5" />
            </div>
          </div>
          <Skeleton height="300px" className="w-full" />
        </div>
      </div>

      {/* Supporting Articles */}
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex gap-4 rounded-lg border p-4"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}
          >
            <Skeleton width="80px" height="80px" className="flex-shrink-0 rounded-md" />
            <div className="flex flex-1 flex-col">
              <Skeleton height="1.125rem" className="mb-2 w-full" />
              <Skeleton height="1.125rem" className="mb-2 w-full" />
              <Skeleton height="1.125rem" className="mb-auto w-3/4" />
              <Skeleton width="120px" height="14px" className="mt-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Featured Rail Skeleton
export function FeaturedRailSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-4"
          style={{ backgroundColor: "var(--color-card-alt)" }}
        >
          <Skeleton width="96px" height="96px" className="flex-shrink-0 rounded-md" />
          <div className="flex-1">
            <Skeleton width="70px" height="14px" className="mb-2" />
            <Skeleton height="1rem" className="mb-1 w-full" />
            <Skeleton height="1rem" className="mb-1 w-full" />
            <Skeleton height="1rem" className="w-3/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Article Page Skeleton
export function ArticlePageSkeleton() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-background)" }}>
      {/* Hero Section */}
      <section className="border-b" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
          <Skeleton width="200px" height="14px" />
          <div className="space-y-6">
            <Skeleton width="100px" height="24px" />
            <Skeleton height="3rem" className="mb-2 w-full" />
            <Skeleton height="3rem" className="w-3/4" />
            <Skeleton height="1.5rem" className="mb-2 w-full" />
            <Skeleton height="1.5rem" className="w-5/6" />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton width="100px" height="14px" />
            <Skeleton width="80px" height="14px" />
          </div>
          <Skeleton height="540px" className="w-full rounded-2xl" />
        </div>
      </section>

      {/* Body Section */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.85fr_1fr]">
            <article className="space-y-4">
              <Skeleton height="1.5rem" className="mb-3 w-full" />
              <Skeleton height="1rem" className="mb-2 w-full" />
              <Skeleton height="1rem" className="mb-2 w-full" />
              <Skeleton height="1rem" className="mb-4 w-4/5" />
              <Skeleton height="1rem" className="mb-2 w-full" />
              <Skeleton height="1rem" className="mb-2 w-full" />
              <Skeleton height="1rem" className="w-3/4" />
            </article>
            <aside>
              <Skeleton height="300px" className="w-full rounded-2xl" />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Skeleton;
