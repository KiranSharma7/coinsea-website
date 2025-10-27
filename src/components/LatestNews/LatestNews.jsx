import React from "react";
import { Link } from "react-router-dom";
import { Filter, RefreshCcw } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../../api/client";
import { resolveCategory } from "../../utils/cryptoCategories";

export default function LatestNews() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts-latest"],
    queryFn: () => getPosts(1),
  });

  if (isLoading) return <p className="p-6 text-center">Loading latest news...</p>;
  if (error) return <p className="p-6 text-center text-red-500">Error loading latest news</p>;

  const articles = data?.articles || [];
  const latestArticles = articles.slice(11, 23); // 12 articles for the grid

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
            Latest
          </h2>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-[#FAECE1]">
              <Filter className="h-4 w-4 text-[#D98C45]" />
              Filters
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/80 px-3 py-1.5 text-xs font-medium shadow-sm hover:bg-[#FAECE1]">
              <RefreshCcw className="h-4 w-4 text-[#D98C45]" />
              Refresh
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {latestArticles.map((article, index) => (
            <Link
              key={article._id || index}
              to={`/article/${article.slug}`}
              className="group flex h-full flex-col overflow-hidden bg-[#FEF8F2] transition hover:-translate-y-0.5"
            >
              <img
                src={article.featuredImage || `https://images.unsplash.com/photo-${1616077168079 + index}?q=80&w=1200&auto=format&fit=crop`}
                alt={article.title}
                className="h-[250px] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase text-[#AD4409]">
                    {resolveCategory(article.category, index)}
                  </span>
                  <span className="text-[10px] text-[#1A1A1A]/60">{article.publishedAt || `${index + 1}h ago`}</span>
                </div>
                <h3 className="line-clamp-3 font-medium text-[#1A1A1A] transition-colors group-hover:!text-[#AD4409]" style={{ fontSize: "18px", lineHeight: "24px" }}>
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
