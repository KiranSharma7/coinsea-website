import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import DOMPurify from "dompurify";
import { getArticle, getPosts } from "../../../api/client";
import {
  Home,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  Sparkles,
  Calendar,
  Clock3,
  Camera,
  TrendingUp,
  TimerReset,
  Send,
  ArrowUpRight,
  LineChart,
  Wallet,
  Globe2,
} from "lucide-react";
import { resolveCategory } from "../../utils/cryptoCategories";

export default function Article() {
  const { slug } = useParams();

  const { data: articleData, isLoading: articleLoading, error: articleError } = useQuery({
    queryKey: ["article", slug],
    queryFn: () => getArticle(slug),
  });

  const { data: postsData } = useQuery({
    queryKey: ["posts-related"],
    queryFn: () => getPosts(1),
  });

  if (articleLoading) return <p className="p-6 text-center">Loading article...</p>;
  if (articleError) return <p className="p-6 text-center text-red-500">Error loading article</p>;

  // Debug: Log the API response
  console.log('Full API Response:', articleData);
  console.log('Article object:', articleData?.article);
  console.log('Direct data:', articleData);

  const article = articleData?.article || articleData || {};
  const relatedArticles = postsData?.articles?.slice(0, 3) || []; // 3 related articles
  const articleCategory = resolveCategory(article.category, 1);

  // Debug: Log what we're actually using
  console.log('Article being used:', article);
  console.log('Has content?', !!article.content);
  console.log('Has excerpt?', !!article.excerpt);

  return (
    <div className="min-h-screen bg-[#FAECE1] text-[#1A1A1A]">
      <main>
        {/* Article Hero */}
        <section className="border-b border-[#D6BEA8]/70 bg-[#FDEBDA]/40">
          <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[#AD4409]">
                  <li>
                    <Link to="/" className="inline-flex items-center gap-1 hover:text-[#1A1A1A]">
                      <Home className="h-3.5 w-3.5" />
                      Home
                    </Link>
                  </li>
                  <li className="h-3 w-px bg-[#D6BEA8]/70"></li>
                  <li>
                    <Link to="#" className="hover:text-[#1A1A1A]">
                      {articleCategory}
                    </Link>
                  </li>
                  <li className="h-3 w-px bg-[#D6BEA8]/70"></li>
                  <li className="text-[#AD4409]">Blockchain</li>
                </ol>
              </nav>
              <div className="flex items-center gap-2 text-xs font-medium text-[#AD4409]">
                <span className="rounded-full border border-[#D6BEA8]/70 bg-[#FAECE1]/80 px-3 py-1">Share</span>
                <button
                  aria-label="Share on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 text-[#AD4409] transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <Twitter className="h-4 w-4" />
                </button>
                <button
                  aria-label="Share on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 text-[#AD4409] transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <Linkedin className="h-4 w-4" />
                </button>
                <button
                  aria-label="Copy link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 text-[#AD4409] transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <LinkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6BEA8]/70 bg-[#FAECE1]/80 px-3 py-1 text-xs font-medium text-[#AD4409]">
                <Sparkles className="h-3.5 w-3.5" />
                {articleCategory}
              </span>
              <h1
                className="text-3xl font-semibold leading-tight tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
              >
                {article.title || "'Next era of DeFi begins': Inside Aave and Maple's new alliance"}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-[#1A1A1A]/90 sm:text-lg">
                {article.excerpt || article.description || "Comprehensive analysis of the latest developments in decentralized finance."}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#AD4409]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5" />
                  <time dateTime={article.publishedAt}>{article.publishedAt || "Apr 24, 2025"}</time>
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5" />
                  7 min read
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full border border-[#D6BEA8]/70 bg-[#FAECE1]/80 px-3 py-1 font-medium text-[#AD4409]">Sponsored by</span>
                <div className="inline-flex items-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-2 text-[#1A1A1A]">
                  <span className="h-3 w-3 rounded-full bg-[#D98C45]"></span>
                  Axiom Digital
                </div>
              </div>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[#D6BEA8]/70 bg-[#FDEBDA]/60 shadow-sm">
              <img
                src={article.featuredImage || "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=900&q=80"}
                alt={article.title}
                className="h-full w-full max-h-[540px] object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[#1A1A1A]/70">
                <span>Featured image for this article.</span>
                <span className="inline-flex items-center gap-1 text-[#AD4409]">
                  <Camera className="h-3.5 w-3.5" />
                  Photo
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Article Body */}
        <section>
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.85fr_1fr]">
              <article className="prose prose-lg max-w-none space-y-8 text-base leading-relaxed text-[#1A1A1A]/90 sm:text-lg">
                {article.excerpt && (
                  <p className="text-xl font-medium leading-relaxed text-[#1A1A1A]">{article.excerpt}</p>
                )}

                {article.content ? (
                  <div
                    className="article-body"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
                  />
                ) : article.excerpt ? (
                  <div>
                    <p>{article.excerpt}</p>
                    <p className="italic text-[#1A1A1A]/70">Full article content is being processed and will be available soon.</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-[#1A1A1A]/70">This article is currently being processed. Please check back soon for the full content.</p>
                    <details className="mt-4 rounded-lg border border-[#D6BEA8]/70 bg-[#FDEBDA]/40 p-4 text-sm">
                      <summary className="cursor-pointer font-semibold text-[#AD4409]">Debug: View API Response</summary>
                      <pre className="mt-2 overflow-auto text-xs">{JSON.stringify(article, null, 2)}</pre>
                    </details>
                  </div>
                )}
              </article>

              <aside className="space-y-6">
                <div className="overflow-hidden rounded-2xl border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm">
                  <div className="border-b border-[#D6BEA8]/70 bg-[#FFF5ED]/70 px-4 py-3 text-xs font-medium uppercase tracking-wide text-[#AD4409]">
                    Analyst dashboard
                  </div>
                  <dl className="divide-y divide-[#D6BEA8]/50">
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm text-[#1A1A1A]/70">MAPL price</dt>
                      <dd className="text-sm font-semibold text-[#1A1A1A]">$18.42</dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm text-[#1A1A1A]/70">24h change</dt>
                      <dd className="inline-flex items-center gap-1 rounded-full bg-[#E3F6EB] px-2.5 py-1 text-xs font-semibold text-[#1F8D41]">
                        <TrendingUp className="h-3.5 w-3.5" />
                        +6.8%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm text-[#1A1A1A]/70">Total pooled liquidity</dt>
                      <dd className="text-sm font-semibold text-[#1A1A1A]">$1.64B</dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm text-[#1A1A1A]/70">Next governance vote</dt>
                      <dd className="inline-flex items-center gap-1 text-sm font-semibold text-[#AD4409]">
                        <TimerReset className="h-4 w-4" />
                        May 2 Emissions update
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-dashed border-[#D6BEA8]/80 bg-[#FAECE1]/60 p-5 text-sm text-[#1A1A1A]/90">
                  <h4 className="text-base font-semibold text-[#1A1A1A]" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
                    Stay ahead
                  </h4>
                  <p className="mt-2">
                    Join 38,000+ investors receiving our Monday DeFi memo with credit dashboards, cross-chain flows, and governance watchlists.
                  </p>
                  <form className="mt-4 flex flex-col gap-2">
                    <label htmlFor="memo-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="memo-email"
                      type="email"
                      placeholder="you@dao.xyz"
                      className="w-full rounded-md border border-[#D6BEA8]/70 bg-white/70 px-3 py-2 text-sm text-[#1A1A1A] outline-none transition focus:ring-2 focus:ring-[#D98C45]/30"
                    />
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#D98C45] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-95"
                    >
                      <Send className="h-4 w-4" />
                      Subscribe
                    </button>
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="border-y border-[#D6BEA8]/70 bg-[#FDEBDA]/50">
          <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[#1A1A1A]" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
                  More to explore
                </h2>
                <p className="text-sm text-[#1A1A1A]/80">Further reading on credit markets and altcoin liquidity cycles.</p>
              </div>
              <Link
                to="#"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[#AD4409] transition hover:text-[#1A1A1A]"
              >
                View all analysis
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related, index) => (
                <Link
                  key={related._id || index}
                  to={`/article/${related.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D6BEA8]/70 bg-[#FFF5ED] transition hover:-translate-y-1 hover:shadow-md"
                >
                  <img
                    loading="lazy"
                    src={related.featuredImage || `https://images.unsplash.com/photo-${1618005198919 + index}?auto=format&fit=crop&w=800&q=80`}
                    alt={related.title}
                    className="h-60 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[#AD4409]">
                      {index === 0 ? (
                        <>
                          <LineChart className="h-3.5 w-3.5" />
                          DeFi Markets
                        </>
                      ) : index === 1 ? (
                        <>
                          <Wallet className="h-3.5 w-3.5" />
                          Crypto Wallet
                        </>
                      ) : (
                        <>
                          <Globe2 className="h-3.5 w-3.5" />
                          Web3
                        </>
                      )}
                    </div>
                    <h3
                      className="text-lg font-semibold leading-snug text-[#1A1A1A] transition-colors group-hover:!text-[#AD4409]"
                      style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
                    >
                      {related.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between text-xs text-[#1A1A1A]/70">
                      <span>4 min read</span>
                      <span>{related.publishedAt || "Apr 18"}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
