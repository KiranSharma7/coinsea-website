import React, { useMemo } from "react";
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
import { ArticlePageSkeleton } from "../Skeleton/Skeleton";
import SEO from "../SEO/SEO";
import { SITE_NAME, resolveCanonical, resolveOgImage } from "../../config/seo";

export default function Article() {
  const { slug } = useParams();

  const { data: articleData, isLoading: articleLoading, error: articleError } = useQuery({
    queryKey: ["article", slug],
    queryFn: () => getArticle(slug),
  });

  const { data: postsData } = useQuery({
    queryKey: ["posts", { page: 1, limit: 35 }],
    queryFn: () => getPosts(1, 35),
  });

  const article = articleData?.article || articleData || {};
  const allRelatedArticles = postsData?.articles || [];
  const relatedArticles = allRelatedArticles.slice(0, 3); // First 3 articles for related
  const articleCategory = resolveCategory(article.category, 1);

  const articleDescription = article.excerpt || article.description || "In-depth cryptocurrency reporting and analysis from coinsae.";
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";
  const articleUrl = article.slug ? resolveCanonical(`/article/${article.slug}`) : resolveCanonical(currentPath);
  const articleImage = resolveOgImage(article.featuredImage);

  const structuredData = useMemo(() => {
    if (!article.title) {
      return null;
    }
    return {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: article.title,
      description: articleDescription,
      datePublished: article.publishedAt || article.createdAt || undefined,
      dateModified: article.updatedAt || article.publishedAt || undefined,
      author: {
        "@type": "Person",
        name: article.author || "coinsae Editorial Team",
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        logo: {
          "@type": "ImageObject",
          url: resolveOgImage(),
        },
      },
      image: articleImage ? [articleImage] : undefined,
      mainEntityOfPage: articleUrl,
    };
  }, [article.title, articleDescription, article.publishedAt, article.updatedAt, article.createdAt, article.author, articleImage, articleUrl]);

  const additionalMeta = useMemo(() => {
    const entries = [];
    if (article.publishedAt) {
      entries.push({ property: "article:published_time", content: article.publishedAt });
    }
    if (article.updatedAt) {
      entries.push({ property: "article:modified_time", content: article.updatedAt });
    }
    if (article.author) {
      entries.push({ property: "article:author", content: article.author });
      entries.push({ name: "author", content: article.author });
    }
    if (articleCategory) {
      entries.push({ property: "article:section", content: articleCategory });
    }
    return entries;
  }, [article.publishedAt, article.updatedAt, article.author, articleCategory]);

  if (articleLoading) return <ArticlePageSkeleton />;
  if (articleError) return <p className="p-6 text-center text-red-500">Error loading article</p>;

  return (
    <>
      <SEO
        title={article.title ? `${article.title} · ${SITE_NAME}` : `${SITE_NAME} Article`}
        description={articleDescription}
        canonical={article.slug ? `/article/${article.slug}` : undefined}
        openGraph={{
          type: "article",
          image: articleImage,
        }}
        twitter={{
          title: article.title,
          description: articleDescription,
          image: articleImage,
        }}
        structuredData={structuredData}
        additionalMeta={additionalMeta}
      />
      <div className="min-h-screen" style={{ backgroundColor: "var(--color-background)", color: "var(--color-text)" }}>
      <main>
        {/* Article Hero */}
        <section className="border-b" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide" style={{ color: "var(--color-heading-hover)" }}>
                  <li>
                    <Link to="/" className="inline-flex items-center gap-1 transition-colors">
                      <Home className="h-3.5 w-3.5" />
                      Home
                    </Link>
                  </li>
                  <li className="h-3 w-px" style={{ backgroundColor: "var(--color-border)" }}></li>
                  <li>
                    <Link to="#" className="transition-colors">
                      {articleCategory}
                    </Link>
                  </li>
                  <li className="h-3 w-px" style={{ backgroundColor: "var(--color-border)" }}></li>
                  <li>Blockchain</li>
                </ol>
              </nav>
              <div className="flex items-center gap-2 text-xs font-medium" style={{ color: "var(--color-heading-hover)" }}>
                <span className="rounded-full border px-3 py-1" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>Share</span>
                <button
                  aria-label="Share on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border transition hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}
                >
                  <Twitter className="h-4 w-4" />
                </button>
                <button
                  aria-label="Share on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border transition hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}
                >
                  <Linkedin className="h-4 w-4" />
                </button>
                <button
                  aria-label="Copy link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border transition hover:-translate-y-0.5 hover:shadow-sm"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}
                >
                  <LinkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}>
                <Sparkles className="h-3.5 w-3.5" />
                {articleCategory}
              </span>
              <h1
                className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
              >
                {article.title || "'Next era of DeFi begins': Inside Aave and Maple's new alliance"}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--color-text-secondary)" }}>
                {article.excerpt || article.description || "Comprehensive analysis of the latest developments in decentralized finance."}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium" style={{ color: "var(--color-heading-hover)" }}>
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
                <span className="rounded-full border px-3 py-1 font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}>Sponsored by</span>
                <div className="inline-flex items-center gap-2 rounded-md border px-3 py-2" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></span>
                  Axiom Digital
                </div>
              </div>
            </div>

            <figure className="overflow-hidden rounded-2xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <img
                src={article.featuredImage || "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=900&q=80"}
                alt={article.title}
                className="h-full w-full max-h-[540px] object-cover"
                fetchpriority="high"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                <span>Featured image for this article.</span>
                <span className="inline-flex items-center gap-1" style={{ color: "var(--color-heading-hover)" }}>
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
              <article className="prose prose-lg max-w-none space-y-8 text-base leading-relaxed sm:text-lg" style={{ color: "var(--color-text-secondary)" }}>
                {article.isAggregated && article.source && (
                  <div
                    className="flex items-center gap-2 rounded-lg border px-4 py-3 text-sm"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-card-alt)",
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    <span>This article was originally published by</span>
                    {article.sourceUrl ? (
                      <a
                        href={article.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline"
                        style={{ color: "var(--color-heading-hover)" }}
                      >
                        {article.source}
                      </a>
                    ) : (
                      <span className="font-semibold" style={{ color: "var(--color-heading-hover)" }}>
                        {article.source}
                      </span>
                    )}
                  </div>
                )}
                {article.excerpt && (
                  <p className="text-xl font-medium leading-relaxed" style={{ color: "var(--color-text)" }}>{article.excerpt}</p>
                )}

                {article.content ? (
                  <div
                    className="article-body"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
                  />
                ) : article.excerpt ? (
                  <div>
                    <p>{article.excerpt}</p>
                    <p className="italic" style={{ color: "var(--color-text-secondary)" }}>Full article content is being processed and will be available soon.</p>
                  </div>
                ) : (
                  <div>
                    <p style={{ color: "var(--color-text-secondary)" }}>This article is currently being processed. Please check back soon for the full content.</p>
                    <details className="mt-4 rounded-lg border p-4 text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                      <summary className="cursor-pointer font-semibold" style={{ color: "var(--color-heading-hover)" }}>Debug: View API Response</summary>
                      <pre className="mt-2 overflow-auto text-xs">{JSON.stringify(article, null, 2)}</pre>
                    </details>
                  </div>
                )}
              </article>

              <aside className="space-y-6">
                <div className="overflow-hidden rounded-2xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                  <div className="border-b px-4 py-3 text-xs font-medium uppercase tracking-wide" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}>
                    Analyst dashboard
                  </div>
                  <dl className="divide-y" style={{ borderColor: "var(--color-border)" }}>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm" style={{ color: "var(--color-text-secondary)" }}>MAPL price</dt>
                      <dd className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>$18.42</dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm" style={{ color: "var(--color-text-secondary)" }}>24h change</dt>
                      <dd className="inline-flex items-center gap-1 rounded-full bg-[#E3F6EB] px-2.5 py-1 text-xs font-semibold text-[#1F8D41]">
                        <TrendingUp className="h-3.5 w-3.5" />
                        +6.8%
                      </dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Total pooled liquidity</dt>
                      <dd className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>$1.64B</dd>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <dt className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Next governance vote</dt>
                      <dd className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: "var(--color-heading-hover)" }}>
                        <TimerReset className="h-4 w-4" />
                        May 2 Emissions update
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-dashed p-5 text-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)", color: "var(--color-text-secondary)" }}>
                  <h4 className="text-base font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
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
                      className="w-full rounded-md border px-3 py-2 text-sm outline-none transition focus:ring-2"
                      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                    />
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-95"
                      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-primary)" }}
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
        <section className="border-y" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  More to explore
                </h2>
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>Further reading on credit markets and altcoin liquidity cycles.</p>
              </div>
              <Link
                to="#"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide transition"
                style={{ color: "var(--color-heading-hover)" }}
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
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border transition hover:-translate-y-1 hover:shadow-md"
                  style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}
                >
                  <img
                    loading="lazy"
                    src={related.featuredImage || `https://images.unsplash.com/photo-${1618005198919 + index}?auto=format&fit=crop&w=800&q=80`}
                    alt={related.title}
                    className="h-60 w-full object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide" style={{ color: "var(--color-heading-hover)" }}>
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
                      className="text-lg font-semibold leading-snug transition-colors"
                      style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
                    >
                      {related.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between text-xs" style={{ color: "var(--color-text-secondary)" }}>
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
    </>
  );
}


