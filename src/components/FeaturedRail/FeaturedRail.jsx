import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";
import { FeaturedRailSkeleton } from "../Skeleton/Skeleton";

export default function FeaturedRail() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", { page: 1, limit: 35 }],
    queryFn: () => getPosts(1, 35),
  });

  if (isLoading) {
    return (
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="py-5">
            <h2 className="mb-3 text-sm font-medium" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif", color: "var(--color-text)" }}>
              Featured
            </h2>
            <FeaturedRailSkeleton />
          </div>
        </div>
      </section>
    );
  }

  if (error) return <p className="p-6 text-center text-red-500">Error loading featured articles</p>;

  const allArticles = data?.articles || [];
  const articles = allArticles.slice(0, 4); // First 4 articles

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-5">
          <h2 className="mb-3 text-sm font-medium" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif", color: "var(--color-text)" }}>
            Featured
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {articles.map((post, index) => (
              <Link
                key={post._id || index}
                to={`/article/${post.slug}`}
                className="group flex items-start gap-3 p-4 transition hover:-translate-y-0.5"
                style={{ backgroundColor: "var(--color-card-alt)" }}
              >
                <img
                  loading="lazy"
                  src={post.featuredImage || `https://images.unsplash.com/photo-${1524140519615 + index}?auto=format&fit=crop&w=900&q=80`}
                  alt={post.title}
                  className="h-24 w-24 flex-shrink-0 rounded-md object-cover"
                  sizes="96px"
                />
                <div className="flex-1">
                  <span className="mb-2 inline-block text-xs font-medium uppercase" style={{ color: "var(--color-heading-hover)" }}>
                    {resolveCategory(post.category, index + 8)}
                  </span>
                  <h3 className="line-clamp-3 font-medium transition-colors group-hover:!text-[var(--color-heading-hover)]" style={{ fontSize: "16px", lineHeight: "22px", color: "var(--color-text)" }}>
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
