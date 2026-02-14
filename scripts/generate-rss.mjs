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
    title: data.title ?? slug,
    excerpt: data.excerpt ?? "",
    date: data.date ?? new Date().toISOString(),
  };
});

const sortedPosts = posts.sort((a, b) => (a.date < b.date ? 1 : -1));

const rssItems = sortedPosts
  .map(
    (post) => `  <item>\n    <title><![CDATA[${post.title}]]></title>\n    <link>${baseUrl}/posts/${post.slug}</link>\n    <description><![CDATA[${post.excerpt}]]></description>\n    <pubDate>${new Date(post.date).toUTCString()}</pubDate>\n    <guid>${baseUrl}/posts/${post.slug}</guid>\n  </item>`
  )
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>Recipe Blog</title>\n  <link>${baseUrl}</link>\n  <description>Fresh recipes and web development insights.</description>\n${rssItems}\n</channel>\n</rss>`;

fs.writeFileSync(path.join(process.cwd(), "public", "rss.xml"), rss);
console.log("Generated rss.xml");
