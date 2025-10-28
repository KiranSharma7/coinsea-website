import React, { useMemo } from "react";
import FeaturedRail from "../FeaturedRail/FeaturedRail";
import SectionSeparator from "../SectionSeparator/SectionSeparator";
import HeroTrending from "../HeroTrending/HeroTrending";
import MarketOverview from "../MarketOverview/MarketOverview";
import CryptoComparison from "../CryptoComparison/CryptoComparison";
import LatestNews from "../LatestNews/LatestNews";
import Altcoins from "../Altcoins/Altcoins";
import LatestBlog from "../LatestBlog/LatestBlog";
import OurProducts from "../OurProducts/OurProducts";
import Newsletter from "../Newsletter/Newsletter";
import SEO from "../SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function Home() {
  const structuredData = useMemo(() => {
    const homepageUrl = resolveCanonical("/");
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: homepageUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${homepageUrl}search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    };
  }, []);

  return (
    <>
      <SEO
        title={`${SITE_NAME} · Cryptocurrency News, Prices & Research`}
        description="Daily cryptocurrency headlines, market data, comparison tools, and long-form analysis from coinsae."
        canonical="/"
        openGraph={{ type: "website" }}
        structuredData={structuredData}
      />
      <div className="min-h-screen" style={{ backgroundColor: "var(--color-background)", color: "var(--color-text)" }}>
        <main>
          <FeaturedRail />
          <SectionSeparator />
          <HeroTrending />
          <SectionSeparator />
          <MarketOverview />
          <SectionSeparator />
          <LatestNews />
          <SectionSeparator />
          <CryptoComparison />
          <SectionSeparator />
          <Altcoins />
          <SectionSeparator />
          <LatestBlog />
          <SectionSeparator />
          <OurProducts />
          <SectionSeparator />
          <Newsletter />
        </main>
      </div>
    </>
  );
}


