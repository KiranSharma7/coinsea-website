import React from "react";
import { Link } from "react-router-dom";
import { Calculator, RefreshCw, TrendingUp, ArrowRight } from "lucide-react";

export default function OurProducts() {
  const products = [
    {
      icon: Calculator,
      title: "Crypto Calculators",
      description: "Stay on top of your crypto game with our easy-to-use calculators.",
      link: "#",
    },
    {
      icon: RefreshCw,
      title: "Crypto Converter",
      description: "Make seamless conversions with our lightning-fast converter!",
      link: "#",
    },
    {
      icon: TrendingUp,
      title: "Crypto Predictions",
      description: "Unlock the future with our AI-powered coin prediction tool!",
      link: "#",
    },
  ];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-bold text-[#1A1A1A]" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
          Our Products
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div key={index} className="flex flex-col bg-white p-8 shadow-sm">
                <div className="mb-4">
                  <Icon className="h-10 w-10 text-[#D98C45]" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#1A1A1A]" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
                  {product.title}
                </h3>
                <p className="mb-6 flex-1 text-sm text-[#4A4A4A]">{product.description}</p>
                <Link to={product.link} className="inline-flex items-center gap-2 bg-[#D98C45] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90">
                  Launch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
