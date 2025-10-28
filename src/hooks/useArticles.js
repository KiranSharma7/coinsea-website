import { useQuery } from "@tanstack/react-query";

// Mock API function - replace with actual API call
const fetchArticles = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mock data - replace with actual API call
  return [
    {
      id: 1,
      title: "Bitcoin Reaches New All-Time High",
      excerpt: "Bitcoin surpasses $70,000 mark amid institutional adoption surge",
      category: "Bitcoin",
      image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&h=600",
      date: "2 hours ago",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Ethereum 2.0 Upgrade Complete",
      excerpt: "Network transitions to proof-of-stake, reducing energy consumption by 99%",
      category: "Ethereum",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600",
      date: "4 hours ago",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "DeFi Protocol Launches Cross-Chain Bridge",
      excerpt: "New bridge enables seamless asset transfers between multiple blockchains",
      category: "DeFi",
      image: "https://images.unsplash.com/photo-1642104704074-907c0698b98d?w=800&h=600",
      date: "6 hours ago",
      readTime: "4 min read",
    },
  ];
};

export function useArticles() {
  return useQuery({
    queryKey: ["articles"],
    queryFn: fetchArticles,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    // Use previous data while fetching new data (optimistic updates)
    placeholderData: (previousData) => previousData,
  });
}

// Mock function for market data
const fetchMarketData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return [
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      image: "/coin-icons/bitcoin.png",
      price: 67240,
      change24h: 1.2,
      change7d: 4.1,
      volume: 28500000000,
      marketCap: 1320000000000,
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      image: "/coin-icons/ethereum.png",
      price: 3180,
      change24h: -0.6,
      change7d: 2.2,
      volume: 15200000000,
      marketCap: 382000000000,
    },
    {
      id: "solana",
      name: "Solana",
      symbol: "SOL",
      image: "/coin-icons/solana.png",
      price: 152.3,
      change24h: 3.8,
      change7d: 9.6,
      volume: 2100000000,
      marketCap: 67000000000,
    },
  ];
};

export function useMarketData() {
  return useQuery({
    queryKey: ["marketData"],
    queryFn: fetchMarketData,
    staleTime: 30 * 1000, // 30 seconds for market data (more frequently updated)
    gcTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 30 * 1000, // Auto-refetch every 30 seconds
    placeholderData: (previousData) => previousData,
  });
}
