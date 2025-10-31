import React from "react";
import { Link } from "react-router-dom";
import { LineChart, Radar, Gavel, Bell, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";
import { HeroTrendingSkeleton } from "../Skeleton/Skeleton";

export default function HeroTrending() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts", { page: 1, limit: 35 }],
    queryFn: () => getPosts(1, 35),
  });

  if (isLoading) {
    return (
      <section>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <HeroTrendingSkeleton />
        </div>
      </section>
    );
  }

  if (error) return <p className="p-6 text-center text-red-500">Error loading articles</p>;

  const allArticles = data?.articles || [];
  const heroArticle = allArticles[16] || {}; // Main hero article
  const subArticles = allArticles.slice(17, 19); // 2 sub articles
  const trendingArticles = allArticles.slice(19, 23); // 4 trending articles

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Hero Story */}
          <article className="lg:col-span-2">
            <Link to={`/article/${heroArticle.slug}`} className="group block overflow-hidden rounded-xl border shadow-sm transition hover:-translate-y-1 hover:shadow-md" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="relative">
                <img
                  src={heroArticle.featuredImage || "https://images.unsplash.com/photo-1640340434393-53295a72a996?q=80&w=1600&auto=format&fit=crop"}
                  alt={heroArticle.title}
                  className="h-64 w-full object-cover sm:h-80 lg:h-[22rem]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 900px"
                  fetchpriority="high"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent/10 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-background)", color: "var(--color-heading-hover)" }}>
                    <LineChart className="h-3.5 w-3.5" />
                    {resolveCategory(heroArticle.category, 6)}
                  </span>
                  <span
                    className="text-2xl font-semibold leading-tight tracking-tight text-white transition-colors group-hover:opacity-90 sm:text-3xl"
                    style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
                  >
                    {heroArticle.title}
                  </span>
                  {/* Removed excerpt/description under hero title as requested */}
                </div>
              </div>
            </Link>

            {/* Sub stories */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {subArticles.map((post, index) => (
                <Link key={post._id || index} to={`/article/${post.slug}`} className="group flex items-stretch gap-4 rounded-lg border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                  <img
                    src={post.featuredImage || `https://images.unsplash.com/photo-${1559526324593 + index}?q=80&w=600&auto=format&fit=crop`}
                    alt={post.title}
                    className="h-24 w-28 rounded-md object-cover"
                    loading="lazy"
                    sizes="112px"
                  />
                  <div className="flex-1">
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-[11px] font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}>
                      {index === 0 ? <Radar className="h-3.5 w-3.5" /> : <Gavel className="h-3.5 w-3.5" />}{" "}
                      {resolveCategory(post.category, index === 0 ? 4 : 3)}
                    </div>
                    <h3
                      className="line-clamp-3 text-base font-semibold leading-snug tracking-tight transition-colors group-hover:!text-[var(--color-heading-hover)]"
                      style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
                    >
                      {post.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                      {post.excerpt || post.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </article>

          {/* Trending Sidebar */}
          <aside aria-label="Trending" className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-xl border p-4 shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif", color: "var(--color-text)" }}>
                    Trending
                  </h3>
                  <Link to="#" className="text-xs font-medium hover:underline" style={{ color: "var(--color-heading-hover)" }}>
                    View all
                  </Link>
                </div>
                <ol className="space-y-3">
                  {trendingArticles.map((post, index) => (
                    <li key={post._id || index} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-semibold" style={{ backgroundColor: "var(--color-card-alt)", color: "var(--color-primary)" }}>{index + 1}</span>
                      <Link to={`/article/${post.slug}`} className="group flex-1">
                        <p className="line-clamp-1 text-sm font-medium leading-snug transition-colors group-hover:!text-[var(--color-heading-hover)]" style={{ color: "var(--color-text)" }}>{post.title}</p>
                        <div className="mt-1 text-xs" style={{ color: "var(--color-text-secondary)" }}>{post.views || "N/A"} readers</div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border p-4 shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                <div className="mb-3 flex items-center gap-2">
                  <Bell className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                  <h3 className="text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif", color: "var(--color-text)" }}>
                    Price alerts
                  </h3>
                </div>
                <form className="space-y-3">
                  <div>
                    <label htmlFor="alert-asset" className="mb-1 block text-xs" style={{ color: "var(--color-text-secondary)" }}>
                      Asset
                    </label>
                    <input
                      id="alert-asset"
                      type="text"
                      placeholder="e.g., BTC"
                      className="w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2"
                      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="alert-above" className="mb-1 block text-xs" style={{ color: "var(--color-text-secondary)" }}>
                        Above
                      </label>
                      <input
                        id="alert-above"
                        type="number"
                        placeholder="72000"
                        className="w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2"
                        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                      />
                    </div>
                    <div>
                      <label htmlFor="alert-below" className="mb-1 block text-xs" style={{ color: "var(--color-text-secondary)" }}>
                        Below
                      </label>
                      <input
                        id="alert-below"
                        type="number"
                        placeholder="64000"
                        className="w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2"
                        style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border text-sm font-medium text-white shadow-sm transition hover:opacity-95"
                    style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-primary)" }}
                  >
                    <Plus className="h-4 w-4" />
                    Create alert
                  </button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
