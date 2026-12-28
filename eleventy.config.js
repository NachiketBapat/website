import path from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
export default function (cfg) {
  cfg.addPassthroughCopy({ "src/css": "css", "src/fonts": "fonts", "src/img": "img", "src/CNAME": "CNAME" });
  // Changes whenever site.css changes, so browsers never use an old copy with a new page.
  cfg.addGlobalData("cssVersion", () => createHash("sha256").update(readFileSync("src/css/site.css")).digest("hex").slice(0, 8));
  // Turns "/books.html" into a link relative to the current page.
  cfg.addFilter("rel", (to, from) => path.posix.relative(path.posix.dirname(from), to));
  cfg.addFilter("day", (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  // One entry per genre that has a published book, in alphabetical order.
  cfg.addFilter("shelves", (genres, books, soon) => genres
    .map((g) => ({ ...g, id: g.name.toLowerCase().replace(/[^a-z]+/g, "-"),
      soon: soon.filter((c) => c.genre === g.name),
      covers: books.filter((b) => b.genre === g.name).flatMap((b) => b.volumes
        ? b.volumes.map((v, i) => ({ img: v.cover, title: b.title, sub: v.name, href: `books/${b.slug}.html#volume-${i + 1}` }))
        : [{ img: b.cover, title: b.title, sub: b.subtitle, href: `books/${b.slug}.html` }]) }))
    .filter((g) => g.covers.length)
    .sort((a, b) => a.name.localeCompare(b.name)));
  cfg.addCollection("posts", (c) => c.getFilteredByGlob("src/blog/*.md").reverse());
  cfg.addCollection("lessons", (c) => c.getFilteredByGlob("src/thinking/*.md").reverse());
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false, htmlTemplateEngine: "njk" };
}
