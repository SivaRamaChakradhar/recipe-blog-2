import type { GetStaticPaths, GetStaticProps } from "next";
import { NextSeo } from "next-seo";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import rehypePrism from "rehype-prism-plus";
import remarkGfm from "remark-gfm";
import Layout from "../../components/Layout";
import { mdxComponents } from "../../components/mdx-components";
import { getPostBySlug, getPostSlugs, Frontmatter } from "../../lib/posts";

interface PostPageProps {
  source: MDXRemoteSerializeResult;
  frontmatter: Frontmatter;
  readingTime: string;
  slug: string;
}

export default function PostPage({ source, frontmatter, readingTime, slug }: PostPageProps) {
  return (
    <Layout>
      <NextSeo
        title={frontmatter.title}
        description={frontmatter.excerpt}
        openGraph={{
          title: frontmatter.title,
          description: frontmatter.excerpt,
          url: `http://localhost:3000/posts/${slug}`,
          type: "article",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
      />
      <article data-testid="blog-post" className="prose prose-slate dark:prose-invert max-w-none">
        <header className="not-prose mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            {frontmatter.date} • {frontmatter.author}
          </p>
          <h1 data-testid="post-title" className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">
            {frontmatter.title}
          </h1>
          <p data-testid="reading-time" className="mt-3 text-sm text-slate-500 dark:text-slate-300">
            {readingTime}
          </p>
        </header>
        <div data-testid="post-content">
          <MDXRemote {...source} components={mdxComponents} />
        </div>
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getPostSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({ params }) => {
  const slug = Array.isArray(params?.slug) ? params?.slug[0] : params?.slug;
  if (!slug) {
    return { notFound: true };
  }
  const post = getPostBySlug(slug);
  const source = await serialize(post.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypePrism],
    },
  });

  return {
    props: {
      source,
      frontmatter: {
        title: post.title,
        date: post.date,
        author: post.author,
        tags: post.tags,
        excerpt: post.excerpt,
      },
      readingTime: post.readingTime,
      slug: post.slug,
    },
  };
};
