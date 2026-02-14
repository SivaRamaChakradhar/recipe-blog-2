import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

export interface Frontmatter {
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
}

export interface PostSummary extends Frontmatter {
  slug: string;
}

export interface PostDetail extends Frontmatter {
  slug: string;
  content: string;
  readingTime: string;
}

const postsDirectory = path.join(process.cwd(), "posts");

const normalizeTags = (tags: unknown): string[] => {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag));
  }
  if (typeof tags === "string") {
    return tags.split(",").map((tag) => tag.trim());
  }
  return [];
};

const toSummary = (slug: string, data: Frontmatter): PostSummary => ({
  slug,
  title: data.title,
  date: data.date,
  author: data.author,
  tags: normalizeTags(data.tags),
  excerpt: data.excerpt,
});

export const getAllPosts = (): PostSummary[] => {
  const files = fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".mdx"));
  const posts = files.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);
    return toSummary(slug, data as Frontmatter);
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
};

export const getPostSlugs = (): string[] => {
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""));
};

export const getPostBySlug = (slug: string): PostDetail => {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const time = readingTime(content).text;

  return {
    ...(data as Frontmatter),
    slug,
    content,
    tags: normalizeTags((data as Frontmatter).tags),
    readingTime: time,
  };
};

export const getPaginatedPosts = (page: number, perPage: number) => {
  const allPosts = getAllPosts();
  const totalPages = Math.ceil(allPosts.length / perPage);
  const start = (page - 1) * perPage;
  const posts = allPosts.slice(start, start + perPage);

  return {
    posts,
    totalPages,
    totalPosts: allPosts.length,
  };
};
