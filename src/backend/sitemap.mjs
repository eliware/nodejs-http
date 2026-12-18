import sitemapRoutesApi from "./sitemap/routes.mjs";
const { getStaticSitemapRoutes } = sitemapRoutesApi();
import sitemapXmlApi from "./sitemap/xml.mjs";
const { escapeXml } = sitemapXmlApi();
const SITE_URL = "https://nodejs.eliware.org";

function renderSitemap(posts, repositoryPaths) {
  const urls = [
    ...getStaticSitemapRoutes(),
    ...repositoryPaths,
    ...posts.map((post) => ({
      url: `/blog/${encodeURIComponent(post.slug)}`,
      lastmod: post.updated_at,
    })),
  ];
  const seen = new Set();
  const uniqueUrls = urls.filter((entry) => {
    const value = typeof entry === "string" ? entry : entry.url;
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniqueUrls
    .map(
      (url) =>
        `  <url><loc>${escapeXml(`${SITE_URL}${typeof url === "string" ? url : url.url}`)}</loc>${typeof url === "string" ? "" : `<lastmod>${escapeXml(url.lastmod)}</lastmod>`}</url>`,
    )
    .join("\n")}\n</urlset>\n`;
}

export default function __moduleApi0() {
  return { renderSitemap };
}
