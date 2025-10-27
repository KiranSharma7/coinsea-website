export const CRYPTO_CATEGORIES = [
  "Blockchain",
  "DeFi",
  "Token",
  "Regulatory Watch",
  "Stablecoin ",
  "Bitcoin",
  "Ethereum ",
  "Web3 ",
  "NFT ",
  "Metaverse",
];

const GENERIC_CATEGORY_LABELS = new Set([
  "popular",
  "latest",
  "news",
  "trending",
  "featured",
  "blog",
  "general",
  "spotlight",
  "updates",
]);

export function resolveCategory(category, index = 0) {
  const trimmedCategory = typeof category === "string" ? category.trim() : "";
  if (trimmedCategory.length > 0 && !GENERIC_CATEGORY_LABELS.has(trimmedCategory.toLowerCase())) {
    return trimmedCategory;
  }

  const fallbackIndex = Number.isFinite(index) ? index : 0;
  return CRYPTO_CATEGORIES[Math.abs(fallbackIndex) % CRYPTO_CATEGORIES.length];
}
