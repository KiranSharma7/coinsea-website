import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, X, Plus, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, BarController, BarElement } from "chart.js";

// Register Chart.js components
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, BarController, BarElement);

// Mock cryptocurrency data
const availableCryptos = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    image: "/coin-icons/bitcoin.png",
    price: 67240,
    marketCap: 1320000000000,
    volume24h: 28500000000,
    circulatingSupply: 19600000,
    maxSupply: 21000000,
    change24h: 1.2,
    change7d: 4.1,
    change30d: 8.5,
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    image: "/coin-icons/ethereum.png",
    price: 3180,
    marketCap: 382000000000,
    volume24h: 15200000000,
    circulatingSupply: 120200000,
    maxSupply: null,
    change24h: -0.6,
    change7d: 2.2,
    change30d: 12.3,
  },
  {
    id: 3,
    name: "Solana",
    symbol: "SOL",
    image: "/coin-icons/solana.png",
    price: 152.3,
    marketCap: 68000000000,
    volume24h: 2800000000,
    circulatingSupply: 446500000,
    maxSupply: null,
    change24h: 3.8,
    change7d: 9.6,
    change30d: 22.1,
  },
  {
    id: 4,
    name: "XRP",
    symbol: "XRP",
    image: "/coin-icons/xrp.png",
    price: 0.62,
    marketCap: 33000000000,
    volume24h: 1200000000,
    circulatingSupply: 53200000000,
    maxSupply: 100000000000,
    change24h: 0.9,
    change7d: -1.7,
    change30d: 5.4,
  },
  {
    id: 5,
    name: "BNB",
    symbol: "BNB",
    image: "/coin-icons/bnb.png",
    price: 584.2,
    marketCap: 84500000000,
    volume24h: 1850000000,
    circulatingSupply: 144800000,
    maxSupply: 200000000,
    change24h: 2.1,
    change7d: 6.8,
    change30d: 15.2,
  },
  {
    id: 6,
    name: "Cardano",
    symbol: "ADA",
    image: "/coin-icons/cardano.png",
    price: 0.58,
    marketCap: 20400000000,
    volume24h: 580000000,
    circulatingSupply: 35200000000,
    maxSupply: 45000000000,
    change24h: -1.5,
    change7d: 4.2,
    change30d: 9.8,
  },
  {
    id: 7,
    name: "Dogecoin",
    symbol: "DOGE",
    image: "/coin-icons/dogecoin.png",
    price: 0.085,
    marketCap: 12100000000,
    volume24h: 760000000,
    circulatingSupply: 142300000000,
    maxSupply: null,
    change24h: 3.2,
    change7d: 7.9,
    change30d: 18.4,
  },
  {
    id: 8,
    name: "Polygon",
    symbol: "MATIC",
    image: "/coin-icons/polygon.png",
    price: 0.72,
    marketCap: 6700000000,
    volume24h: 340000000,
    circulatingSupply: 9300000000,
    maxSupply: 10000000000,
    change24h: 1.8,
    change7d: 5.3,
    change30d: 11.7,
  },
  {
    id: 9,
    name: "Polkadot",
    symbol: "DOT",
    image: "/coin-icons/polkadot.png",
    price: 7.45,
    marketCap: 10200000000,
    volume24h: 280000000,
    circulatingSupply: 1370000000,
    maxSupply: null,
    change24h: -0.8,
    change7d: 3.1,
    change30d: 6.9,
  },
];

export default function CryptoComparison() {
  const [selectedCryptos, setSelectedCryptos] = useState([availableCryptos[0], availableCryptos[1]]);
  const [showDropdown, setShowDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const chartRefs = useRef([]);
  const chartInstances = useRef([]);

  // Format large numbers
  const formatNumber = (num) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatSupply = (num) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    return num.toLocaleString();
  };

  const handleAddCrypto = (crypto, index) => {
    const newSelected = [...selectedCryptos];
    newSelected[index] = crypto;
    setSelectedCryptos(newSelected);
    setShowDropdown(null);
    setSearchTerm("");
  };

  const handleRemoveCrypto = (index) => {
    if (selectedCryptos.length > 1) {
      const newSelected = selectedCryptos.filter((_, i) => i !== index);
      setSelectedCryptos(newSelected);
    }
  };

  const handleAddSlot = () => {
    if (selectedCryptos.length < 4) {
      setShowDropdown(selectedCryptos.length);
    }
  };

  const filteredCryptos = availableCryptos.filter(
    (crypto) =>
      !selectedCryptos.find((s) => s.id === crypto.id) &&
      (crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) || crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Generate chart data
  const generateChartData = (crypto) => {
    const basePrice = crypto.price;
    const change = crypto.change30d;
    const volatility = Math.abs(change) / 10;

    return Array.from({ length: 30 }, (_, i) => {
      const progress = i / 29;
      const trend = basePrice * (change / 100) * progress;
      const noise = (Math.random() - 0.5) * basePrice * volatility * 0.01;
      return basePrice + trend + noise;
    });
  };

  // Initialize charts
  useEffect(() => {
    // Destroy existing charts
    chartInstances.current.forEach((chart) => {
      if (chart) chart.destroy();
    });
    chartInstances.current = [];

    // Create new charts
    selectedCryptos.forEach((crypto, index) => {
      if (chartRefs.current[index]) {
        const ctx = chartRefs.current[index].getContext("2d");
        const chartData = generateChartData(crypto);

        const chart = new Chart(ctx, {
          type: "line",
          data: {
            labels: Array.from({ length: 30 }, (_, i) => i),
            datasets: [
              {
                data: chartData,
                borderColor: crypto.change30d >= 0 ? "#2E7D32" : "#C62828",
                backgroundColor: "transparent",
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                mode: "index",
                intersect: false,
                callbacks: {
                  label: (context) => `$${context.parsed.y.toFixed(2)}`,
                },
              },
            },
            scales: {
              x: { display: false },
              y: { display: false },
            },
          },
        });

        chartInstances.current[index] = chart;
      }
    });

    return () => {
      chartInstances.current.forEach((chart) => {
        if (chart) chart.destroy();
      });
    };
  }, [selectedCryptos]);

  const comparisonMetrics = [
    { label: "Price", key: "price", format: (val) => `$${val.toLocaleString()}` },
    { label: "Market Cap", key: "marketCap", format: formatNumber },
    { label: "24h Volume", key: "volume24h", format: formatNumber },
    { label: "Circulating Supply", key: "circulatingSupply", format: formatSupply },
    { label: "Max Supply", key: "maxSupply", format: (val) => (val ? formatSupply(val) : "Unlimited") },
    { label: "24h Change", key: "change24h", format: (val) => `${val > 0 ? "+" : ""}${val.toFixed(2)}%`, highlight: true },
    { label: "7d Change", key: "change7d", format: (val) => `${val > 0 ? "+" : ""}${val.toFixed(2)}%`, highlight: true },
    { label: "30d Change", key: "change30d", format: (val) => `${val > 0 ? "+" : ""}${val.toFixed(2)}%`, highlight: true },
  ];

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              className="text-lg font-semibold tracking-tight"
              style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}
            >
              Compare Cryptocurrencies
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--color-text-secondary)" }}>
              Side-by-side comparison of market metrics and performance
            </p>
          </div>
        </div>

        {/* Crypto Selection Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {selectedCryptos.map((crypto, index) => (
            <div
              key={crypto.id}
              className="relative overflow-hidden rounded-xl border shadow-sm"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
            >
              {selectedCryptos.length > 1 && (
                <button
                  onClick={() => handleRemoveCrypto(index)}
                  className="absolute right-2 top-2 z-10 cursor-pointer rounded-full p-1 transition-colors hover:bg-red-100"
                  style={{ backgroundColor: "rgba(198, 40, 40, 0.1)" }}
                >
                  <X className="h-4 w-4 text-red-600" />
                </button>
              )}

              <div className="p-4">
                <div className="mb-3 flex items-center gap-3">
                  <img
                    src={crypto.image}
                    alt={crypto.name}
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                    sizes="40px"
                  />
                  <div>
                    <h3 className="font-semibold" style={{ color: "var(--color-text)" }}>
                      {crypto.name}
                    </h3>
                    <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                      {crypto.symbol}
                    </p>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
                    ${crypto.price.toLocaleString()}
                  </div>
                  <div className="mt-1 flex items-center gap-1">
                    {crypto.change24h >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${crypto.change24h >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {crypto.change24h > 0 ? "+" : ""}
                      {crypto.change24h.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="h-20">
                  <canvas ref={(el) => (chartRefs.current[index] = el)}></canvas>
                </div>
              </div>

              <button
                onClick={() => setShowDropdown(index)}
                className="w-full cursor-pointer border-t py-2.5 text-center text-sm font-medium transition-colors hover:bg-opacity-50"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-primary)" }}
              >
                Change Crypto
              </button>

              {/* Dropdown */}
              {showDropdown === index && (
                <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border shadow-lg" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                  <div className="p-3">
                    <input
                      type="text"
                      placeholder="Search cryptocurrency..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
                      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-background)", color: "var(--color-text)", "--tw-ring-color": "var(--color-primary)" }}
                      autoFocus
                    />
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {filteredCryptos.length > 0 ? (
                      filteredCryptos.map((crypto) => (
                        <button
                          key={crypto.id}
                          onClick={() => handleAddCrypto(crypto, index)}
                          className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-opacity-50"
                          style={{ backgroundColor: "transparent", color: "var(--color-text)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--color-card-alt)")}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                        >
                          <img
                            src={crypto.image}
                            alt={crypto.name}
                            className="h-8 w-8 rounded-full object-cover"
                            loading="lazy"
                            sizes="32px"
                          />
                          <div>
                            <div className="font-medium">{crypto.name}</div>
                            <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                              {crypto.symbol}
                            </div>
                          </div>
                          <div className="ml-auto text-right">
                            <div className="text-sm font-medium">${crypto.price.toLocaleString()}</div>
                            <div className={`text-xs ${crypto.change24h >= 0 ? "text-green-600" : "text-red-600"}`}>
                              {crypto.change24h > 0 ? "+" : ""}
                              {crypto.change24h.toFixed(2)}%
                            </div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
                        No cryptocurrencies found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Add More Button */}
          {selectedCryptos.length < 4 && (
            <button
              onClick={handleAddSlot}
              className="flex min-h-[280px] cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed transition-colors hover:border-opacity-100"
              style={{ borderColor: "var(--color-border)", backgroundColor: "transparent" }}
            >
              <div className="rounded-full p-3" style={{ backgroundColor: "var(--color-card-alt)" }}>
                <Plus className="h-6 w-6" style={{ color: "var(--color-primary)" }} />
              </div>
              <span className="font-medium" style={{ color: "var(--color-text)" }}>
                Add Crypto to Compare
              </span>
              <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                Up to 4 total
              </span>
            </button>
          )}
        </div>

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="border-b px-4 py-3" style={{ borderColor: "var(--color-border)" }}>
            <div className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text)" }}>
              <BarChart3 className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              Detailed Comparison
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead style={{ backgroundColor: "var(--color-card-alt)" }}>
                <tr>
                  <th className="px-4 py-3 text-left font-medium" style={{ color: "var(--color-text)" }}>
                    Metric
                  </th>
                  {selectedCryptos.map((crypto) => (
                    <th key={crypto.id} className="px-4 py-3 text-left font-medium" style={{ color: "var(--color-text)" }}>
                      {crypto.symbol}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--color-border)" }}>
                {comparisonMetrics.map((metric) => (
                  <tr key={metric.key} style={{ backgroundColor: "var(--color-card)" }}>
                    <td className="px-4 py-3 font-medium" style={{ color: "var(--color-text-secondary)" }}>
                      {metric.label}
                    </td>
                    {selectedCryptos.map((crypto) => {
                      const value = crypto[metric.key];
                      const formattedValue = metric.format(value);
                      const isPositive = metric.highlight && value > 0;
                      const isNegative = metric.highlight && value < 0;

                      return (
                        <td key={crypto.id} className="px-4 py-3">
                          {metric.highlight ? (
                            <span
                              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${
                                isPositive
                                  ? "bg-[#E8F5E9] text-[#2E7D32]"
                                  : isNegative
                                    ? "bg-[#FDECEA] text-[#C62828]"
                                    : "bg-[#FFF4E5] text-[#AD4409]"
                              }`}
                            >
                              {isPositive && <TrendingUp className="h-3.5 w-3.5" />}
                              {isNegative && <TrendingDown className="h-3.5 w-3.5" />}
                              {formattedValue}
                            </span>
                          ) : (
                            <span style={{ color: "var(--color-text)" }}>{formattedValue}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
