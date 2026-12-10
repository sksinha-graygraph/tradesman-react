import titles from "../routes.json" with { type: "json" };

export const siteOrigin = "https://www.tradesmanpainting.com";
export const pageTitles = titles;
export const defaultDescription = "Looking for reliable painting contractors in Marin County, CA? Get professional interior, exterior, and drywall painting services in Novato and surrounding areas.";
export const pageDescriptions = {
  "/interior-painting": "Looking for professional interior painting in Marin County, CA? Get quality interior painting services from experienced painters for your home or property.",
  "/locations/petaluma-ca/": "Looking for reliable painting contractors in Petaluma, CA? Get professional residential and commercial painting services with quality workmanship and lasting results.",
  "/locations/san-rafael-ca/": "Hire professional painters in San Rafael, CA, for quality residential painting. Get expert interior and exterior painting services from local contractors.",
};

export function canonicalPath(pathname) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return Object.keys(pageTitles).find((route) => (route === "/" ? "/" : route.replace(/\/+$/, "")) === path) ?? "/";
}

export function canonicalUrl(pathname) {
  return `${siteOrigin}${canonicalPath(pathname)}`;
}
