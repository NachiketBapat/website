import path from "node:path";
export default function (cfg) {
  cfg.addPassthroughCopy({ "src/css": "css", "src/fonts": "fonts", "src/img": "img", "src/CNAME": "CNAME", "src/apps/daily-accounts-manual.pdf": "apps/daily-accounts-manual.pdf" });
  // Turns "/books.html" into a link relative to the current page.
  cfg.addFilter("rel", (to, from) => path.posix.relative(path.posix.dirname(from), to));
  cfg.addFilter("day", (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  cfg.addCollection("posts", (c) => c.getFilteredByGlob("src/blog/*.md").reverse());
  cfg.addCollection("lessons", (c) => c.getFilteredByGlob("src/thinking/*.md").reverse());
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false, htmlTemplateEngine: "njk" };
}
