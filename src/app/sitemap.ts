import type { MetadataRoute } from "next";
import { blogData } from "@/data/blogData";

const BASE_URL = "https://www.infinityconstructionnyc.com";

const staticRoutes = [
  "",
  "/about",
  "/blog",
  "/book-appointment",
  "/brick-pointing",
  "/brownstone-facade-restoration",
  "/brownstone-facade-restoration-inc",
  "/brownstone-facade-restoration-brooklyn",
  "/brownstone-facade-restoration-manhattan",
  "/brownstone-facade-restoration-queens",
  "/brownstone-facade-restoration-the-bronx",
  "/brownstone-renovation-brooklyn-ny-brownstone-repair-contractors",
  "/brownstone-repair-restoration-services-in-NYC",
  "/brownstone-restoration",
  "/brownstone-restoration-brooklyn",
  "/brownstone-restoration-cost-guide",
  "/brownstone-restoration-manhattan",
  "/brownstone-restoration-queens",
  "/brownstone-restoration-the-bronx",
  "/brownstone-stoop-renovation",
  "/construction-restoration-bronx",
  "/construction-restoration-brooklyn",
  "/construction-restoration-manhattan",
  "/construction-restoration-queens",
  "/contact",
  "/faq",
  "/fire-escape-restoration",
  "/gallery",
  "/historical-landmark",
  "/historical-landmark-restoration-bronx",
  "/historical-landmark-restoration-brooklyn",
  "/historical-landmark-restoration-manhattan",
  "/historical-landmark-restoration-queens",
  "/historical-landmarks-design-restoration",
  "/industries",
  "/manhattan-brownstone-restoration",
  "/masonry-contractors",
  "/painting-and-masonry",
  "/paving",
  "/portfolio",
  "/projects",
  "/roof-restoration-and-weatherproofing",
  "/roofing",
  "/services",
  "/site-map",
  "/stucco",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/blog" ? 0.8 : 0.75,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogData.map((blog) => ({
    url: `${BASE_URL}/blog/${blog.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...blogEntries];
}
