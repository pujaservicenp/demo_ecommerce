// Staff build the portfolio as a CMS page: a heading names a category and the
// images under it are that category's projects. Image alt text is the caption.

const decode = (text) =>
  text
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();

const attribute = (tag, name) =>
  tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"))?.slice(2).find((v) => v !== undefined) ?? "";

export function parsePortfolio(html, assetsDir = "") {
  const items = [];
  const seen = new Set();
  let category = "";

  for (const match of String(html ?? "").matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>|<img\b[^>]*>/gi)) {
    if (match[1] !== undefined) {
      category = decode(match[1]);
      continue;
    }

    let src = decode(attribute(match[0], "src"));
    const local = src.startsWith("/demo/");
    if (src.startsWith("/") && !local) src = assetsDir.replace(/\/$/, "") + src;
    if (!(local || /^https?:\/\//i.test(src)) || seen.has(src)) continue;

    seen.add(src);
    items.push({ src, category, title: decode(attribute(match[0], "alt")) });
  }

  return items;
}
