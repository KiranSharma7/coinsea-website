import React from "react";
import { Link } from "react-router-dom";
import { LineChart, Radar, Gavel, Bell, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";

export default function HeroTrending() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts-hero"],
    queryFn: () => getPosts(1),
  });

  if (isLoading) return <p className="p-6 text-center">Loading articles...</p>;
  if (error) return <p className="p-6 text-center text-red-500">Error loading articles</p>;

  const articles = data?.articles || [];
  const heroArticle = articles[4] || {}; // Main hero article
  const subArticles = articles.slice(5, 7); // 2 sub articles
  const trendingArticles = articles.slice(7, 11); // 4 trending articles

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Hero Story */}
          <article className="lg:col-span-2">
            <Link to={`/article/${heroArticle.slug}`} className="group block overflow-hidden rounded-xl border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="relative">
                <img
                  src={heroArticle.featuredImage || "https://images.unsplash.com/photo-1640340434393-53295a72a996?q=80&w=1600&auto=format&fit=crop"}
                  alt={heroArticle.title}
                  className="h-64 w-full object-cover sm:h-80 lg:h-[22rem]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAECE1] via-transparent/5 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6BEA8]/70 bg-[#FAECE1]/90 px-3 py-1 text-xs font-medium text-[#AD4409]">
                    <LineChart className="h-3.5 w-3.5" />
                    {resolveCategory(heroArticle.category, 6)}
                  </span>
                  <span
                    className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl"
                    style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
                  >
                    {heroArticle.title}
                  </span>
                  <p className="mt-2 text-sm text-[#1A1A1A]">
                    {heroArticle.excerpt || heroArticle.description}
                  </p>
                </div>
              </div>
            </Link>

            {/* Sub stories */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {subArticles.map((post, index) => (
                <Link key={post._id || index} to={`/article/${post.slug}`} className="group flex items-stretch gap-4 rounded-lg border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <img
                    src={post.featuredImage || `https://images.unsplash.com/photo-${1559526324593 + index}?q=80&w=600&auto=format&fit=crop`}
                    alt={post.title}
                    className="h-24 w-28 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#D6BEA8]/70 bg-[#FAECE1]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#AD4409]">
                      {index === 0 ? <Radar className="h-3.5 w-3.5" /> : <Gavel className="h-3.5 w-3.5" />}{" "}
                      {resolveCategory(post.category, index === 0 ? 4 : 3)}
                    </div>
                    <h3
                      className="line-clamp-3 text-base font-semibold leading-snug tracking-tight text-[#1A1A1A] transition-colors group-hover:!text-[#AD4409]"
                      style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
                    >
                      {post.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[#1A1A1A]">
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
              <div className="rounded-xl border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#1A1A1A]" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
                    Trending
                  </h3>
                  <Link to="#" className="text-xs font-medium text-[#AD4409] hover:underline" style={{ color: "#AD4409" }}>
                    View all
                  </Link>
                </div>
                <ol className="space-y-3">
                  {trendingArticles.map((post, index) => (
                    <li key={post._id || index} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FAECE1] text-xs font-semibold text-[#D98C45]">{index + 1}</span>
                      <Link to={`/article/${post.slug}`} className="group flex-1">
                        <p className="line-clamp-1 text-sm font-medium leading-snug text-[#1A1A1A] transition-colors group-hover:!text-[#AD4409]">{post.title}</p>
                        <div className="mt-1 text-xs text-[#1A1A1A]">{post.views || "N/A"} readers</div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2">
                  <Bell className="h-4 w-4 text-[#D98C45]" />
                  <h3 className="text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
                    Price alerts
                  </h3>
                </div>
                <form className="space-y-3">
                  <div>
                    <label htmlFor="alert-asset" className="mb-1 block text-xs text-[#1A1A1A]">
                      Asset
                    </label>
                    <input
                      id="alert-asset"
                      type="text"
                      placeholder="e.g., BTC"
                      className="w-full rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-2 text-sm outline-none ring-[#D98C45]/20 transition placeholder:text-[#AD4409] focus:ring-2"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="alert-above" className="mb-1 block text-xs text-[#1A1A1A]">
                        Above
                      </label>
                      <input
                        id="alert-above"
                        type="number"
                        placeholder="72000"
                        className="w-full rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-2 text-sm outline-none ring-[#D98C45]/20 transition placeholder:text-[#AD4409] focus:ring-2"
                      />
                    </div>
                    <div>
                      <label htmlFor="alert-below" className="mb-1 block text-xs text-[#1A1A1A]">
                        Below
                      </label>
                      <input
                        id="alert-below"
                        type="number"
                        placeholder="64000"
                        className="w-full rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-2 text-sm outline-none ring-[#D98C45]/20 transition placeholder:text-[#AD4409] focus:ring-2"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#D98C45] px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-95"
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
