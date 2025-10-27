import React from "react";
import FeaturedRail from "../FeaturedRail/FeaturedRail";
import SectionSeparator from "../SectionSeparator/SectionSeparator";
import HeroTrending from "../HeroTrending/HeroTrending";
import MarketOverview from "../MarketOverview/MarketOverview";
import LatestNews from "../LatestNews/LatestNews";
import Altcoins from "../Altcoins/Altcoins";
import LatestBlog from "../LatestBlog/LatestBlog";
import OurProducts from "../OurProducts/OurProducts";
import Newsletter from "../Newsletter/Newsletter";

export default function Home() {
  return (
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
        <Altcoins />
        <SectionSeparator />
        <LatestBlog />
        <SectionSeparator />
        <OurProducts />
        <SectionSeparator />
        <Newsletter />
      </main>
    </div>
  );
}
