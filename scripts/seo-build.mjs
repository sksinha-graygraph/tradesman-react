import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, join } from "node:path";
import { siteOrigin, pageTitles, pageDescriptions, defaultDescription, canonicalUrl } from "../src/data/site.js";
import dimensions from "../src/data/imageDimensions.json" with { type: "json" };
import slides from "../src/data/heroSlides.js";

const heroes = {
  "/": [slides[0].image, true],
  "/about": ["about-banner-", true],
  "/services": ["services-banner-", true],
  "/residential-painting": ["interior-result-", false],
  "/interior-painting": ["interior-result-", false],
  "/locations/petaluma-ca/": ["exterior-painting-tfteCfKm", false],
  "/locations/san-rafael-ca/": ["interior-result-", false],
  "/drywall-installation": ["drywall-installation-5-", false],
  "/drywall-repair": ["drywall-work-", false],
  "/projects": ["projects-banner-", true],
  "/testimonials": ["testimonials-banner-", true],
  "/blog": ["about-banner-", true],
  "/contact": ["contact-banner-", true],
};

function preloadHero(path) {
  const [prefix, responsive] = heroes[path] ?? [];
  const src = Object.keys(dimensions).find((url) => url === prefix || url.split("/").at(-1).startsWith(prefix));
  if (!src) return "";
  const [width, , widths] = dimensions[src];
  const srcset = widths.map((w) => `${w === width ? src : src.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`).join(", ");
  // The homepage hero fills a tall viewport, so its crop needs more pixels than its CSS width on phones.
  const sizes = path === "/" ? "(min-width: 768px) max(100vw, 143vh), max(100vw, 116vh)" : "100vw";
  return `<link rel="preload" as="image" href="${src}"${responsive ? ` imagesrcset="${srcset}" imagesizes="${sizes}"` : ""} fetchpriority="high" />`;
}

const escapeXml = (value) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char]));

// Emit crawlable metadata in each route's HTML, even before React runs.
export default function seoBuild() {
  let outDir;
  let isBuild;
  return {
    name: "static-route-seo",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
      isBuild = config.command === "build";
    },
    configurePreviewServer(server) {
      // Vite's SPA fallback otherwise serves the homepage for extensionless URLs.
      server.middlewares.use((request, _response, next) => {
        const pathname = new URL(request.url, "http://localhost").pathname;
        const route = Object.keys(pageTitles).find((path) => path.replace(/\/$/, "") === pathname.replace(/\/$/, ""));
        if (route && route !== "/") request.url = `${route.replace(/\/$/, "")}/index.html`;
        next();
      });
    },
    async closeBundle() {
      if (!isBuild) return;
      const template = await readFile(join(outDir, "index.html"), "utf8");
      for (const [path, title] of Object.entries(pageTitles)) {
        const url = canonicalUrl(path);
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeXml(title)}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/, `$1${url}$2`)
          .replace(/(<meta (?:property="og:url"|name="twitter:url") content=")[^"]*("\s*\/>)/g, `$1${url}$2`)
          .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*("\s*\/>)/g, `$1${escapeXml(title)}$2`)
          .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description")\s+content=")[^"]*("\s*\/>)/g, `$1${escapeXml(pageDescriptions[path] ?? defaultDescription)}$2`)
          .replace("</head>", `${preloadHero(path)}\n</head>`);
        const directory = join(outDir, path.replace(/^\/|\/$/g, ""));
        await mkdir(directory, { recursive: true });
        await writeFile(join(directory, "index.html"), html);
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pageTitles).map((path) => `  <url><loc>${escapeXml(canonicalUrl(path))}</loc></url>`).join("\n")}\n</urlset>\n`;
      await writeFile(join(outDir, "sitemap.xml"), sitemap);
      await writeFile(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
    },
  };
}
