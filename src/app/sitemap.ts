import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogPosts";
import { founderPovs } from "@/lib/founderPovs";

const BASE = "https://www.sarvopaya.com";

// Static routes, add new pages here when created
const staticRoutes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/",                                     changeFrequency: "weekly",  priority: 1.0 },
  { path: "/about",                                changeFrequency: "monthly", priority: 0.7 },
  { path: "/author/jay-solanki",                   changeFrequency: "weekly",  priority: 0.85 },
  { path: "/contact",                              changeFrequency: "monthly", priority: 0.8 },
  { path: "/work",                                 changeFrequency: "weekly",  priority: 0.8 },
  { path: "/industries",                           changeFrequency: "monthly", priority: 0.6 },
  { path: "/resources",                            changeFrequency: "weekly",  priority: 0.8 },
  { path: "/privacy-policy",                       changeFrequency: "yearly",  priority: 0.3 },
  // Services
  { path: "/services/lead-generation-growth-marketing", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/shopware-development",        changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/d2c-marketing",              changeFrequency: "weekly",  priority: 0.95 },
  { path: "/services/seo",                         changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/social-media-marketing",     changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/advertising",                 changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/website-digital-experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/website-development",        changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/Conversion-Rate-Optimisation", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/landing-pages-funnels",      changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ai-automation",              changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/growth-consulting",           changeFrequency: "monthly", priority: 0.7 },
  { path: "/services/go-to-market-startegy-expert", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/digital-audit",               changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/growth-strategy",             changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ongoing-advisory",            changeFrequency: "monthly", priority: 0.9 },
  // Solutions
  { path: "/solutions",                           changeFrequency: "monthly", priority: 0.75 },
  { path: "/solutions/need-more-leads",           changeFrequency: "monthly", priority: 0.7 },
  { path: "/solutions/need-more-sales",           changeFrequency: "monthly", priority: 0.7 },
  { path: "/solutions/need-better-operations",    changeFrequency: "monthly", priority: 0.7 },
  { path: "/solutions/launching-a-new-product",   changeFrequency: "monthly", priority: 0.7 },
  // Resources
  { path: "/resource/blogs",                      changeFrequency: "weekly",  priority: 0.8 },
  { path: "/resources/founders-pov",              changeFrequency: "weekly",  priority: 0.7 },
  // Locations hub
  { path: "/locations",                           changeFrequency: "monthly", priority: 0.7 },
  // Locations, P1 markets
  { path: "/locations/usa",                       changeFrequency: "monthly", priority: 0.8 },
  { path: "/locations/uk",                        changeFrequency: "monthly", priority: 0.8 },
  { path: "/locations/uae",                       changeFrequency: "monthly", priority: 0.8 },
  { path: "/locations/saudi-arabia",              changeFrequency: "monthly", priority: 0.8 },
  // Locations, P2 markets
  { path: "/locations/australia",                 changeFrequency: "monthly", priority: 0.7 },
  { path: "/locations/canada",                    changeFrequency: "monthly", priority: 0.7 },
  { path: "/locations/singapore",                 changeFrequency: "monthly", priority: 0.7 },
  // Campaigns & microsites
  { path: "/ces-2027",                            changeFrequency: "monthly", priority: 0.8 },
  // Ahmedabad landing pages
  { path: "/best-digital-marketing-agency-ahmedabad",          changeFrequency: "monthly", priority: 0.85 },
  { path: "/best-d2c-marketing-agency-ahmedabad",              changeFrequency: "monthly", priority: 0.85 },
  { path: "/best-branding-agency-ahmedabad",                   changeFrequency: "monthly", priority: 0.85 },
  { path: "/ecommerce-digital-marketing-agency-ahmedabad",     changeFrequency: "monthly", priority: 0.85 },
  // Additional services
  { path: "/services/aeo-agency-in-india",        changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/branding-design",            changeFrequency: "monthly", priority: 0.8 },
];

// Date of last significant site-wide update — bump when making major content changes
const STATIC_PAGES_UPDATED = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE}${path}`,
    lastModified: STATIC_PAGES_UPDATED,
    changeFrequency,
    priority,
  }));

  // Dynamic blog posts, auto-updates as blogPosts.ts grows
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE}/${post.slug}`,
    lastModified: new Date(post.dateModified ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Dynamic founder POV posts
  const povEntries: MetadataRoute.Sitemap = founderPovs.map((post) => ({
    url: `${BASE}/resources/founders-pov/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...povEntries];
}
