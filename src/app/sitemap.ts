import type { MetadataRoute } from "next";

const base = "https://www.kaluchatravels.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/destinations`, priority: 0.8 },
    { url: `${base}/flights`, priority: 0.7 },
    { url: `${base}/visa-application`, priority: 0.7 },
  ];
}