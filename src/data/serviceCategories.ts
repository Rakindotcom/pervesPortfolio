import type { ServiceCategory } from "@/types";

export interface ServiceCategoryMeta {
  id: ServiceCategory;
  label: string;
}

export const SERVICE_CATEGORIES: readonly ServiceCategoryMeta[] = [
  { id: "websites-cro", label: "Websites & CRO" },
  { id: "seo-content", label: "SEO & Content" },
  { id: "paid-media", label: "Paid Media" },
  { id: "social-creative", label: "Social & Creative" },
  { id: "strategy-analytics", label: "Strategy & Analytics" },
] as const;

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, string> = {
  "websites-cro": "Websites & CRO",
  "seo-content": "SEO & Content",
  "paid-media": "Paid Media",
  "social-creative": "Social & Creative",
  "strategy-analytics": "Strategy & Analytics",
};

export const SERVICE_BEST_FOR: Record<string, string> = {
  "website-development": "Businesses that need a fast, credible website",
  "website-marketing": "Businesses turning a website into a lead channel",
  cro: "Websites with traffic but too few enquiries or sales",
  seo: "Businesses that want compounding organic traffic",
  "technical-seo": "Sites with crawl, indexation, speed, or structure issues",
  "local-seo": "Local businesses that need calls, visits, and map visibility",
  "off-page-seo": "Brands building authority and relevant backlinks",
  "seo-content-writing": "Businesses that need search-led articles and service pages",
  "guest-post-services": "Brands that need editorial placements and authority links",
  "content-marketing": "Businesses building demand with useful content",
  "meta-ads": "E-commerce and local businesses using Facebook and Instagram",
  "google-ads": "Businesses capturing high-intent search demand",
  "tiktok-ads": "Consumer brands that can win with short-form creative",
  "pinterest-ads": "Visual, lifestyle, home, fashion, and e-commerce brands",
  "chatgpt-ads": "Brands preparing for AI-led product discovery",
  "media-buying": "Businesses that need one accountable paid-media plan",
  "social-media-management": "Brands that need consistent, purposeful social content",
  "creative-content": "Brands that need video, photo, design, and ad creative",
  "marketing-strategy": "Businesses that need a clear growth roadmap before spending",
  "analytics-tracking": "Businesses that cannot trust their marketing data",
};

/** Problem-keyword synonyms so visitors can search by bottleneck as well as service name. */
export const SERVICE_PROBLEM_KEYWORDS: Record<string, string[]> = {
  "website-development": ["slow", "speed", "website", "redesign", "rebuild", "nextjs", "storefront", "outdated"],
  "website-marketing": ["leads", "sales", "orders", "customers", "landing page", "website", "enquiries"],
  cro: ["leads", "sales", "orders", "customers", "conversion", "slow", "speed", "website", "checkout", "enquiries"],
  seo: ["ranking", "google", "traffic", "organic", "search", "visibility", "ai search"],
  "technical-seo": ["slow", "speed", "website", "ranking", "google", "traffic", "crawl", "index", "core web vitals"],
  "local-seo": ["ranking", "google", "traffic", "maps", "local", "calls", "visits", "gbp"],
  "off-page-seo": ["ranking", "google", "traffic", "backlinks", "authority", "links"],
  "seo-content-writing": ["ranking", "google", "traffic", "content", "articles", "blog", "copy"],
  "guest-post-services": ["ranking", "google", "traffic", "backlinks", "editorial", "placements"],
  "content-marketing": ["content", "ranking", "google", "traffic", "demand", "articles"],
  "meta-ads": ["leads", "sales", "orders", "customers", "facebook", "instagram", "paid media", "ads"],
  "google-ads": ["leads", "sales", "orders", "customers", "ppc", "search ads", "paid media", "ads"],
  "tiktok-ads": ["leads", "sales", "orders", "customers", "video", "short-form", "paid media", "ads"],
  "pinterest-ads": ["leads", "sales", "orders", "customers", "visual", "paid media", "ads"],
  "chatgpt-ads": ["leads", "sales", "ai", "discovery", "paid media", "ads"],
  "media-buying": ["leads", "sales", "orders", "customers", "ad spend", "paid media", "ads", "campaigns"],
  "social-media-management": ["content", "social", "community", "instagram", "facebook", "posting"],
  "creative-content": ["content", "social", "video", "creative", "photo", "design", "reels", "ad creative"],
  "marketing-strategy": ["strategy", "plan", "roadmap", "disconnected", "growth", "funnel"],
  "analytics-tracking": ["tracking", "analytics", "pixel", "capi", "ga4", "gtm", "attribution", "data"],
};
