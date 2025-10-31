import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";
import { AltcoinsSkeleton } from "../Skeleton/Skeleton";

export default function Altcoins() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", { page: 1, limit: 35 }],
    queryFn: () => getPosts(1, 35),
  });

  if (isLoading) {
    return (
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
            Altcoins
          </h2>
          <AltcoinsSkeleton />
        </div>
      </section>
    );
  }

  if (error) return <p className="p-6 text-center text-red-500">Error loading altcoins</p>;

  const allArticles = data?.articles || [];
  const heroArticle = allArticles[23] || {}; // Main altcoin article
  const supportingArticles = allArticles.slice(24, 27); // 3 supporting articles

  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
          Altcoins
        </h2>

        {/* Hero Story */}
        <div className="max-w-[1160px] overflow-hidden border" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="grid md:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col items-center justify-center p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-medium" style={{ color: "var(--color-heading-hover)" }}>
                  <span>{resolveCategory(heroArticle.category, 5)}</span>
                  <span className="h-1 w-1 rounded-full" style={{ backgroundColor: "var(--color-heading-hover)" }}></span>
                  <span>{heroArticle.publishedAt || "24 mins ago"}</span>
                </div>
                <Link to={`/article/${heroArticle.slug}`} className="group block">
                  <h2
                    className="text-3xl font-semibold leading-tight transition-colors group-hover:!text-[var(--color-heading-hover)] sm:text-4xl"
                    style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
                  >
                    {heroArticle.title || "'Next era of DeFi begins': Inside Aave and Maple's new alliance"}
                  </h2>
                </Link>
              </div>
            </div>
            <div className="h-full">
              <img
                loading="lazy"
                src={heroArticle.featuredImage || "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=900&q=80"}
                alt={heroArticle.title || "Altcoin coverage"}
                className="h-full w-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Supporting Stories */}
        <div className="grid gap-6 md:grid-cols-3">
          {supportingArticles.map((article, index) => (
            <Link
              key={article._id || index}
              to={`/article/${article.slug}`}
              className="group flex gap-4 rounded-lg border p-4 transition hover:-translate-y-1 hover:shadow-md"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}
            >
              <img
                loading="lazy"
                src={article.featuredImage || `https://images.unsplash.com/photo-${1591696205602 + index}?auto=format&fit=crop&w=200&q=80`}
                alt={article.title}
                className="h-20 w-20 flex-shrink-0 rounded-md object-cover"
                sizes="80px"
              />
              <div className="flex flex-col">
                <h3
                  className="line-clamp-3 text-lg font-medium leading-snug transition-colors group-hover:!text-[var(--color-heading-hover)]"
                  style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
                >
                  {article.title}
                </h3>
                <div className="mt-auto flex items-center gap-3 pt-4 text-xs font-medium" style={{ color: "var(--color-heading-hover)" }}>
                  <span>{resolveCategory(article.category, index + 9)}</span>
                  <span>{article.publishedAt || `${5 + index} hours ago`}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
