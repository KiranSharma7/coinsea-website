import { useEffect } from "react";
import { DEFAULT_SEO, SITE_NAME, resolveCanonical, resolveOgImage } from "../../config/seo";

const MANAGED_SELECTOR = "data-managed-seo";

const DEFAULT_TWITTER_CARD = "summary_large_image";

function createOrUpdateMeta(name, content, { property } = {}) {
  if (!content) {
    return;
  }

  const managedSelector = property ? `meta[${MANAGED_SELECTOR}][property='${property}']` : `meta[${MANAGED_SELECTOR}][name='${name}']`;
  let meta = document.head.querySelector(managedSelector);

  if (!meta) {
    const fallbackSelector = property ? `meta[property='${property}']` : name ? `meta[name='${name}']` : null;
    if (fallbackSelector) {
      meta = document.head.querySelector(fallbackSelector);
    }
    if (meta) {
      meta.setAttribute(MANAGED_SELECTOR, "true");
    }
  }

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(MANAGED_SELECTOR, "true");
    if (property) {
      meta.setAttribute("property", property);
    } else if (name) {
      meta.setAttribute("name", name);
    }
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", content);
}

function removeManagedNodes() {
  const previousMeta = document.head.querySelectorAll(`meta[${MANAGED_SELECTOR}]`);
  previousMeta.forEach((node) => node.remove());

  const previousLinks = document.head.querySelectorAll(`link[${MANAGED_SELECTOR}]`);
  previousLinks.forEach((node) => node.remove());

  const previousScripts = document.head.querySelectorAll(`script[${MANAGED_SELECTOR}]`);
  previousScripts.forEach((node) => node.remove());
}

function appendCanonical(url) {
  if (!url) {
    return;
  }

  let link = document.head.querySelector(`link[${MANAGED_SELECTOR}][rel='canonical']`);
  if (!link) {
    link = document.head.querySelector("link[rel='canonical']");
  }

  if (!link) {
    link = document.createElement("link");
    document.head.appendChild(link);
  }

  link.setAttribute(MANAGED_SELECTOR, "true");
  link.setAttribute("rel", "canonical");
  link.setAttribute("href", url);
}

function appendStructuredData(structuredData) {
  if (!structuredData) {
    return;
  }

  const script = document.createElement("script");
  script.setAttribute(MANAGED_SELECTOR, "true");
  script.setAttribute("type", "application/ld+json");
  script.text = JSON.stringify(structuredData);
  document.head.appendChild(script);
}

export default function SEO({
  title,
  description,
  keywords,
  canonical,
  openGraph = {},
  twitter = {},
  structuredData,
  additionalMeta = [],
}) {
  useEffect(() => {
    if (typeof document === "undefined") {
      return () => {};
    }

    const previousTitle = document.title;
    const finalTitle = title || DEFAULT_SEO.title;

    document.title = finalTitle;

    removeManagedNodes();

    createOrUpdateMeta("description", description || DEFAULT_SEO.description);
    createOrUpdateMeta("keywords", keywords || DEFAULT_SEO.keywords);

    const canonicalUrl = resolveCanonical(canonical || window.location.pathname);
    appendCanonical(canonicalUrl);

    const ogTitle = openGraph.title || finalTitle;
    const ogDescription = openGraph.description || description || DEFAULT_SEO.description;
    const ogType = openGraph.type || "website";
    const ogUrl = openGraph.url || canonicalUrl;
    const ogImage = resolveOgImage(openGraph.image || DEFAULT_SEO.defaultImage);

    createOrUpdateMeta(undefined, ogTitle, { property: "og:title" });
    createOrUpdateMeta(undefined, ogDescription, { property: "og:description" });
    createOrUpdateMeta(undefined, ogType, { property: "og:type" });
    createOrUpdateMeta(undefined, ogUrl, { property: "og:url" });
    createOrUpdateMeta(undefined, SITE_NAME, { property: "og:site_name" });
    createOrUpdateMeta(undefined, ogImage, { property: "og:image" });

    const twitterCard = twitter.card || DEFAULT_TWITTER_CARD;
    const twitterHandle = twitter.handle || DEFAULT_SEO.twitterHandle;
    const twitterTitle = twitter.title || finalTitle;
    const twitterDescription = twitter.description || ogDescription;
    const twitterImage = resolveOgImage(twitter.image || ogImage);

    createOrUpdateMeta("twitter:card", twitterCard);
    if (twitterHandle) {
      createOrUpdateMeta("twitter:site", twitterHandle);
      createOrUpdateMeta("twitter:creator", twitter.creator || twitterHandle);
    }
    createOrUpdateMeta("twitter:title", twitterTitle);
    createOrUpdateMeta("twitter:description", twitterDescription);
    createOrUpdateMeta("twitter:image", twitterImage);

    additionalMeta.forEach((metaEntry) => {
      if (!metaEntry || !metaEntry.content) {
        return;
      }
      if (metaEntry.property) {
        createOrUpdateMeta(undefined, metaEntry.content, { property: metaEntry.property });
      } else if (metaEntry.name) {
        createOrUpdateMeta(metaEntry.name, metaEntry.content);
      }
    });

    appendStructuredData(structuredData);

    return () => {
      document.title = previousTitle;
      removeManagedNodes();
    };
  }, [title, description, keywords, canonical, openGraph, twitter, structuredData, additionalMeta]);

  return null;
}
