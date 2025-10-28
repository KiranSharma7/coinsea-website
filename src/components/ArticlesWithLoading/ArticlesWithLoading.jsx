import React from "react";
import { useArticles } from "../../hooks/useArticles";
import { ArticleCardSkeleton, GridSkeleton } from "../Skeleton/Skeleton";
import { TrendingUp, Clock } from "lucide-react";

export default function ArticlesWithLoading() {
  const { data: articles, isLoading, isError, error } = useArticles();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h2
            className="text-2xl font-bold"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Latest Articles
            {isLoading && (
              <span className="ml-3 text-sm font-normal" style={{ color: "var(--color-text-secondary)" }}>
                Loading...
              </span>
            )}
          </h2>
        </div>

        {/* Loading State */}
        {isLoading && <GridSkeleton count={3} columns={3} Component={ArticleCardSkeleton} />}

        {/* Error State */}
        {isError && (
          <div
            className="rounded-xl border p-6 text-center"
            style={{ borderColor: "#C62828", backgroundColor: "#FDECEA" }}
          >
            <p className="font-semibold text-[#C62828]">Failed to load articles</p>
            <p className="mt-2 text-sm text-[#C62828]">{error?.message || "Please try again later"}</p>
          </div>
        )}

        {/* Success State */}
        {!isLoading && !isError && articles && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="overflow-hidden rounded-xl border shadow-sm transition-transform hover:scale-[1.02]"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-card)",
                }}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-4">
                  <span
                    className="inline-block rounded px-2 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--color-primary)",
                      color: "#fff",
                    }}
                  >
                    {article.category}
                  </span>
                  <h3
                    className="my-3 text-lg font-semibold leading-tight"
                    style={{ color: "var(--color-text)" }}
                  >
                    {article.title}
                  </h3>
                  <p className="mb-3 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && articles && articles.length === 0 && (
          <div
            className="rounded-xl border p-12 text-center"
            style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
          >
            <p style={{ color: "var(--color-text-secondary)" }}>No articles available at the moment</p>
          </div>
        )}
      </div>
    </section>
  );
}
