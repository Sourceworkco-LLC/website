import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  "",
  "/about",
  "/contact",
  "/government",
  "/government/capabilities",
  "/government/rfq",
  "/government/suppliers",
  "/government/teaming",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route === "/government" ? 0.9 : 0.8,
  }));
}
