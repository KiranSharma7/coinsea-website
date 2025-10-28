import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip } from "chart.js";

// Register Chart.js components
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip);

export default function MarketOverview() {
  const mainChartRef = useRef(null);
  const btcChartRef = useRef(null);
  const ethChartRef = useRef(null);
  const solChartRef = useRef(null);
  const xrpChartRef = useRef(null);

  const mainChartInstance = useRef(null);
  const btcChartInstance = useRef(null);
  const ethChartInstance = useRef(null);
  const solChartInstance = useRef(null);
  const xrpChartInstance = useRef(null);

  // Mock market data
  const marketData = [
    {
      name: "Bitcoin",
      symbol: "BTC",
      image: "/coin-icons/bitcoin.png",
      price: "$67,240",
      change24h: { value: "1.2%", positive: true },
      change7d: { value: "4.1%", neutral: true },
      chartId: "mktBTC",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      image: "/coin-icons/ethereum.png",
      price: "$3,180",
      change24h: { value: "-0.6%", positive: false },
      change7d: { value: "2.2%", positive: true },
      chartId: "mktETH",
    },
    {
      name: "Solana",
      symbol: "SOL",
      image: "/coin-icons/solana.png",
      price: "$152.30",
      change24h: { value: "3.8%", positive: true },
      change7d: { value: "9.6%", positive: true },
      chartId: "mktSOL",
    },
    {
      name: "XRP",
      symbol: "XRP",
      image: "/coin-icons/xrp.png",
      price: "$0.62",
      change24h: { value: "0.9%", neutral: true },
      change7d: { value: "-1.7%", positive: false },
      chartId: "mktXRP",
    },
  ];

  useEffect(() => {
    // Helper function to generate random data
    const generateData = (count, min, max) => {
      return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
    };

    // Common chart config
    const commonConfig = {
      type: "line",
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: { display: false },
        },
        elements: {
          line: { tension: 0.4, borderWidth: 1.5 },
          point: { radius: 0 },
        },
      },
    };

    // Destroy existing charts before creating new ones
    if (mainChartInstance.current) {
      mainChartInstance.current.destroy();
    }
    if (btcChartInstance.current) {
      btcChartInstance.current.destroy();
    }
    if (ethChartInstance.current) {
      ethChartInstance.current.destroy();
    }
    if (solChartInstance.current) {
      solChartInstance.current.destroy();
    }
    if (xrpChartInstance.current) {
      xrpChartInstance.current.destroy();
    }

    // Main chart
    if (mainChartRef.current) {
      mainChartInstance.current = new Chart(mainChartRef.current, {
        ...commonConfig,
        data: {
          labels: Array.from({ length: 30 }, (_, i) => i),
          datasets: [
            {
              data: generateData(30, 65000, 68000),
              borderColor: "#D98C45",
              backgroundColor: "transparent",
            },
          ],
        },
      });
    }

    // Mini charts
    const miniCharts = [
      { ref: btcChartRef, instance: btcChartInstance, color: "#2E7D32" },
      { ref: ethChartRef, instance: ethChartInstance, color: "#C62828" },
      { ref: solChartRef, instance: solChartInstance, color: "#2E7D32" },
      { ref: xrpChartRef, instance: xrpChartInstance, color: "#AD4409" },
    ];

    miniCharts.forEach(({ ref, instance, color }) => {
      if (ref.current) {
        instance.current = new Chart(ref.current, {
          ...commonConfig,
          data: {
            labels: Array.from({ length: 7 }, (_, i) => i),
            datasets: [
              {
                data: generateData(7, 50, 100),
                borderColor: color,
                backgroundColor: "transparent",
              },
            ],
          },
        });
      }
    });

    // Cleanup function
    return () => {
      if (mainChartInstance.current) {
        mainChartInstance.current.destroy();
      }
      if (btcChartInstance.current) {
        btcChartInstance.current.destroy();
      }
      if (ethChartInstance.current) {
        ethChartInstance.current.destroy();
      }
      if (solChartInstance.current) {
        solChartInstance.current.destroy();
      }
      if (xrpChartInstance.current) {
        xrpChartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
            Market Overview
          </h2>
          <Link to="#" className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium hover:underline" style={{ color: "var(--color-primary)" }}>
            View all markets
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Movers Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="border-b px-4 py-3" style={{ borderColor: "var(--color-border)" }}>
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text)" }}>
                  <Zap className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                  Top movers (24h)
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y text-sm" style={{ borderColor: "var(--color-border)" }}>
                  <thead style={{ backgroundColor: "var(--color-card-alt)" }}>
                    <tr className="text-left text-xs" style={{ color: "var(--color-text)" }}>
                      <th className="px-4 py-3 font-medium">Asset</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                      <th className="px-4 py-3 font-medium">24h</th>
                      <th className="px-4 py-3 font-medium">7d</th>
                      <th className="px-4 py-3 font-medium">Trend</th>
                      <th className="px-4 py-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                    {marketData.map((asset, index) => (
                      <tr key={asset.symbol} className="transition-colors" style={{ backgroundColor: "var(--color-card)" }}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <img
                              alt={asset.name}
                              src={asset.image}
                              className="h-6 w-6 rounded object-cover"
                              loading="lazy"
                              sizes="24px"
                            />
                            <div>
                              <div className="font-medium" style={{ color: "var(--color-text)" }}>{asset.name}</div>
                              <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{asset.symbol}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3" style={{ color: "var(--color-text)" }}>{asset.price}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${
                              asset.change24h.positive
                                ? "bg-[#E8F5E9] text-[#2E7D32]"
                                : asset.change24h.neutral
                                  ? "bg-[#FFF4E5] text-[#AD4409]"
                                  : "bg-[#FDECEA] text-[#C62828]"
                            }`}
                          >
                            {asset.change24h.positive ? (
                              <TrendingUp className="h-3.5 w-3.5" />
                            ) : (
                              <TrendingDown className="h-3.5 w-3.5" />
                            )}
                            {asset.change24h.value}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${
                              asset.change7d.positive
                                ? "bg-[#E8F5E9] text-[#2E7D32]"
                                : asset.change7d.neutral
                                  ? "bg-[#FFF4E5] text-[#AD4409]"
                                  : "bg-[#FDECEA] text-[#C62828]"
                            }`}
                          >
                            <Activity className="h-3.5 w-3.5" />
                            {asset.change7d.value}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-8 w-28">
                            <canvas
                              ref={
                                index === 0
                                  ? btcChartRef
                                  : index === 1
                                    ? ethChartRef
                                    : index === 2
                                      ? solChartRef
                                      : xrpChartRef
                              }
                            ></canvas>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-heading-hover)" }}>
                            Trade
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Chart Card */}
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: "var(--color-border)" }}>
                <div className="flex items-center gap-2">
                  <img
                    src="/coin-icons/bitcoin.png"
                    alt="BTC icon"
                    className="h-6 w-6 rounded object-cover"
                    loading="lazy"
                    sizes="24px"
                  />
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>BTC / USD</div>
                    <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>Live snapshot (simulated)</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="cursor-pointer rounded-md border px-2 py-1 text-xs font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>1D</button>
                  <button className="cursor-pointer rounded-md border px-2 py-1 text-xs font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>1W</button>
                  <button className="cursor-pointer rounded-md border px-2 py-1 text-xs font-medium" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}>1M</button>
                </div>
              </div>
              <div className="p-4">
                <div className="h-64 w-full">
                  <canvas ref={mainChartRef} aria-label="Bitcoin price chart" role="img"></canvas>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
