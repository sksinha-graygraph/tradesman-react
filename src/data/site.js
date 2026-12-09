import titles from "../routes.json" with { type: "json" };

export const siteOrigin = "https://www.tradesmanpainting.com";
export const pageTitles = titles;

export function canonicalPath(pathname) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return Object.keys(pageTitles).find((route) => (route === "/" ? "/" : route.replace(/\/+$/, "")) === path) ?? "/";
}

export function canonicalUrl(pathname) {
  return `${siteOrigin}${canonicalPath(pathname)}`;
}
