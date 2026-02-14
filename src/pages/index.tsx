import type { GetStaticProps } from "next";
import { NextSeo } from "next-seo";
import Layout from "../components/Layout";
import PostCard from "../components/PostCard";
import { getAllPosts, PostSummary } from "../lib/posts";

interface HomeProps {
  posts: PostSummary[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <Layout>
      <NextSeo
        title="Recipe Blog"
        description="A high-performance, SEO-optimized recipe and web development blog."
        openGraph={{
          title: "Recipe Blog",
          description: "A high-performance, SEO-optimized recipe and web development blog.",
          url: "http://localhost:3000",
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
      />
      <section className="flex flex-col gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Featured Posts
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900 dark:text-white">
            Fresh ideas for modern content teams
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Explore our newest recipes, performance tips, and Next.js experiments.
          </p>
        </div>
        <div data-testid="post-list" className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = getAllPosts().slice(0, 6);

  return {
    props: {
      posts,
    },
  };
};
