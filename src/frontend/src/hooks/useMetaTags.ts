import { useEffect } from "react";

interface MetaTagsOptions {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: string;
}

export function useMetaTags({
  title,
  description,
  ogImage,
  ogType = "website",
}: MetaTagsOptions) {
  useEffect(() => {
    // Title
    document.title = title;

    // Helper to upsert a meta tag
    const setMeta = (selector: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const attr = selector.includes("property=") ? "property" : "name";
        const val = selector.match(/"([^"]+)"/)?.[1] ?? "";
        el.setAttribute(attr, val);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:type"]', ogType);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    if (ogImage) {
      const absoluteImage = ogImage.startsWith("http")
        ? ogImage
        : `${window.location.origin}${ogImage}`;
      setMeta('meta[property="og:image"]', absoluteImage);
      setMeta('meta[name="twitter:card"]', "summary_large_image");
      setMeta('meta[name="twitter:image"]', absoluteImage);
    } else {
      setMeta('meta[name="twitter:card"]', "summary");
    }
  }, [title, description, ogImage, ogType]);
}
