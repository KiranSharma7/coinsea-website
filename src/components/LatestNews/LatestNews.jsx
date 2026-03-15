import React from "react";
import { Link } from "react-router-dom";
import { Filter, RefreshCcw } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";
import { BlogCardSkeleton, GridSkeleton } from "../Skeleton/Skeleton";

export default function LatestNews() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", { page: 1, limit: 35 }],
    queryFn: () => getPosts(1, 35),
  });

  if (isLoading) {
    return (
      <section>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
              Latest
            </h2>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>
                <Filter className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                Filters
              </button>
              <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>
                <RefreshCcw className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                Refresh
              </button>
            </div>
          </div>
          <GridSkeleton count={12} Component={BlogCardSkeleton} columns={4} />
        </div>
      </section>
    );
  }

  if (error) return <p className="p-6 text-center text-red-500">Error loading latest news</p>;

  const allArticles = data?.articles || [];
  // Try to get 12 articles, but adapt based on available data
  const articles = allArticles.slice(4, 16); // Articles 5-16 (12 articles)

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
            Latest
          </h2>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>
              <Filter className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              Filters
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>
              <RefreshCcw className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              Refresh
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, index) => (
            <Link
              key={article._id || index}
              to={`/article/${article.slug}`}
              className="group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--color-card-alt)" }}
            >
              <img
                src={article.featuredImage || `https://images.unsplash.com/photo-${1616077168079 + index}?q=80&w=1200&auto=format&fit=crop`}
                alt={article.title}
                className="h-[250px] w-full object-cover"
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase" style={{ color: "var(--color-heading-hover)" }}>
                    {resolveCategory(article.category, index)}
                  </span>
                  <span className="text-[10px]" style={{ color: "var(--color-text-secondary)" }}>{article.publishedAt || `${index + 1}h ago`}</span>
                </div>
                {article.isAggregated && article.source && (
                  <span className="text-[10px] font-medium" style={{ color: "var(--color-text-secondary)" }}>
                    Source: {article.source}
                  </span>
                )}
                <h3 className="line-clamp-3 font-medium transition-colors group-hover:!text-[var(--color-heading-hover)]" style={{ fontSize: "18px", lineHeight: "24px", color: "var(--color-text)" }}>
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
