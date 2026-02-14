import fs from "fs";
import path from "path";
import matter from "gray-matter";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const postsDirectory = path.join(process.cwd(), "posts");

const postFiles = fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".mdx"));
const posts = postFiles.map((fileName) => {
  const slug = fileName.replace(/\.mdx$/, "");
  const fileContents = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data } = matter(fileContents);
  return {
    slug,
    date: data.date ?? new Date().toISOString(),
  };
});

const totalPages = Math.max(1, Math.ceil(posts.length / 10));
const pageUrls = Array.from({ length: totalPages }, (_, index) => {
  const page = index + 1;
  return page === 1 ? `${baseUrl}/blog` : `${baseUrl}/blog/${page}`;
});

const urls = [
  `${baseUrl}/`,
  ...pageUrls,
  ...posts.map((post) => `${baseUrl}/posts/${post.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join("\n")}\n</urlset>`;

fs.writeFileSync(path.join(process.cwd(), "public", "sitemap.xml"), sitemap);
console.log("Generated sitemap.xml");
