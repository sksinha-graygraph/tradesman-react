import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import titles from "../src/routes.json" with { type: "json" };
import images from "../src/data/imageDimensions.json" with { type: "json" };
import { pageDescriptions } from "../src/data/site.js";

const origin = "https://www.tradesmanpainting.com";

test("page-specific descriptions appear in built search and social metadata", async () => {
  for (const [route, description] of Object.entries(pageDescriptions)) {
    const html = await readFile(join("dist", route.replace(/^\/|\/$/g, ""), "index.html"), "utf8");
    for (const attribute of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
      const tag = html.match(new RegExp(`<meta ${attribute}\\s+content="([^"]+)"`));
      assert.equal(tag?.[1], description, `${route}: ${attribute}`);
    }
  }
});

test("every public page has exactly one self-referencing canonical in built HTML", async () => {
  for (const [route, title] of Object.entries(titles)) {
    const html = await readFile(join("dist", route.replace(/^\/|\/$/g, ""), "index.html"), "utf8");
    const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/g)];
    assert.equal(canonicals.length, 1, route);
    assert.equal(canonicals[0][1], origin + route, route);
    assert.ok(html.includes(`<title>${title.replaceAll("&", "&amp;")}</title>`), route);
    assert.ok(html.includes(`<meta property="og:url" content="${origin + route}"`), route);
  }
});

test("robots points to a real XML sitemap containing every canonical route exactly once", async () => {
  const robots = await readFile("dist/robots.txt", "utf8");
  assert.match(robots, /^Sitemap: https:\/\/www\.tradesmanpainting\.com\/sitemap\.xml$/m);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locations.sort(), Object.keys(titles).map((route) => origin + route).sort());
  const developmentSitemap = await readFile("public/sitemap.xml", "utf8");
  const developmentLocations = [...developmentSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(developmentLocations.sort(), locations, "development and production sitemap coverage must agree");
});

test("every advertised responsive image is present in the build as a valid WebP file", async () => {
  for (const [src, [width, height, widths]] of Object.entries(images)) {
    assert.ok(width > 0 && height > 0, src);
    for (const size of widths) {
      const url = size === width ? src : src.replace(/\.webp$/, `-${size}w.webp`);
      const data = await readFile(join("dist", url.replace(/^\//, "")));
      assert.equal(data.toString("ascii", 0, 4), "RIFF", url);
      assert.equal(data.toString("ascii", 8, 12), "WEBP", url);
    }
  }
});
