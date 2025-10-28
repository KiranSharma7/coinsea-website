export const SITE_NAME = "coinsae";
export const FALLBACK_ORIGIN = "https://coinsae.example";

export const DEFAULT_SEO = {
  title: `${SITE_NAME} · Daily Markets & Insights`,
  description: "coinsae brings real-time cryptocurrency news, market data, and analysis to help traders and investors stay ahead of the digital asset markets.",
  keywords: [
    "cryptocurrency news",
    "bitcoin analysis",
    "crypto markets",
    "blockchain insights",
    "defi updates",
  ].join(", "),
  twitterHandle: "@coinsae",
  defaultImage: "/coinsae-logo.svg",
};

export function resolveCanonical(pathname) {
  if (!pathname) {
    return getOrigin();
  }

  if (/^https?:\/\//i.test(pathname)) {
    return pathname;
  }

  const normalisedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${getOrigin()}${normalisedPath}`;
}

export function resolveOgImage(imagePath) {
  if (!imagePath) {
    return absolutePath(DEFAULT_SEO.defaultImage);
  }

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  return absolutePath(imagePath);
}

function absolutePath(pathname) {
  if (!pathname) {
    return undefined;
  }
  const normalisedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${getOrigin()}${normalisedPath}`;
}

function getOrigin() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return FALLBACK_ORIGIN.replace(/\/$/, "");
}


