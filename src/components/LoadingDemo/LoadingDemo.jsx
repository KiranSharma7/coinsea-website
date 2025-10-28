import React, { useState } from "react";
import {
  ArticleCardSkeleton,
  CryptoCardSkeleton,
  TableRowSkeleton,
  FeaturedArticleSkeleton,
  ListItemSkeleton,
  ChartSkeleton,
  TextBlockSkeleton,
  GridSkeleton,
} from "../Skeleton/Skeleton";

export default function LoadingDemo() {
  const [showSkeletons, setShowSkeletons] = useState(true);

  return (
    <section className="py-16" style={{ backgroundColor: "var(--color-background)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2
            className="mb-4 text-3xl font-bold"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Loading States Demo
          </h2>
          <p className="mb-6" style={{ color: "var(--color-text-secondary)" }}>
            Toggle to see skeleton loaders in action
          </p>
          <button
            onClick={() => setShowSkeletons(!showSkeletons)}
            className="cursor-pointer rounded-lg px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            {showSkeletons ? "Hide Skeletons" : "Show Skeletons"}
          </button>
        </div>

        {showSkeletons && (
          <div className="space-y-12">
            {/* Article Cards Grid */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Article Cards Loading
              </h3>
              <GridSkeleton count={3} columns={3} />
            </div>

            {/* Featured Article */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Featured Article Loading
              </h3>
              <FeaturedArticleSkeleton />
            </div>

            {/* Crypto Cards */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Market Data Loading
              </h3>
              <div
                className="overflow-hidden rounded-xl border shadow-sm"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-card)",
                }}
              >
                <CryptoCardSkeleton />
                <CryptoCardSkeleton />
                <CryptoCardSkeleton />
                <CryptoCardSkeleton />
              </div>
            </div>

            {/* Table Loading */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Table Loading
              </h3>
              <div
                className="overflow-hidden rounded-xl border shadow-sm"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-card)",
                }}
              >
                <table className="min-w-full">
                  <thead
                    style={{ backgroundColor: "var(--color-card-alt)" }}
                  >
                    <tr className="text-left text-xs" style={{ color: "var(--color-text)" }}>
                      <th className="px-4 py-3 font-medium">Asset</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                      <th className="px-4 py-3 font-medium">24h</th>
                      <th className="px-4 py-3 font-medium">7d</th>
                      <th className="px-4 py-3 font-medium">Trend</th>
                      <th className="px-4 py-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                  </tbody>
                </table>
              </div>
            </div>

            {/* List Items */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                List Items Loading
              </h3>
              <div
                className="overflow-hidden rounded-xl border shadow-sm"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-card)",
                }}
              >
                <ListItemSkeleton />
                <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />
                <ListItemSkeleton />
                <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />
                <ListItemSkeleton />
                <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />
                <ListItemSkeleton />
              </div>
            </div>

            {/* Charts */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Chart Loading
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                <ChartSkeleton />
                <ChartSkeleton />
              </div>
            </div>

            {/* Text Blocks */}
            <div>
              <h3
                className="mb-4 text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Text Content Loading
              </h3>
              <div
                className="rounded-xl border p-6 shadow-sm"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-card)",
                }}
              >
                <TextBlockSkeleton lines={5} />
              </div>
            </div>
          </div>
        )}

        {!showSkeletons && (
          <div className="py-12 text-center" style={{ color: "var(--color-text-secondary)" }}>
            <p>Click the button above to see skeleton loaders</p>
          </div>
        )}
      </div>
    </section>
  );
}
