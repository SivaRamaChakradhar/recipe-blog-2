import type { GetStaticProps } from "next";
import { NextSeo } from "next-seo";
import Layout from "../../components/Layout";
import Pagination from "../../components/Pagination";
import PostCard from "../../components/PostCard";
import { getPaginatedPosts, PostSummary } from "../../lib/posts";

interface BlogListingProps {
  posts: PostSummary[];
  totalPages: number;
}

export default function BlogListing({ posts, totalPages }: BlogListingProps) {
  return (
    <Layout>
      <NextSeo
        title="Blog | Recipe Blog"
        description="Browse all blog posts with performance, SEO, and MDX tips."
        openGraph={{
          title: "Blog | Recipe Blog",
          description: "Browse all blog posts with performance, SEO, and MDX tips.",
          url: "http://localhost:3000/blog",
          type: "website",
        }}
        twitter={{
          cardType: "summary_large_image",
        }}
      />
      <section className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
            All Posts
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Browse every article, recipe, and tutorial.
          </p>
        </div>
        <div data-testid="post-list" className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <Pagination currentPage={1} totalPages={totalPages} basePath="/blog" />
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<BlogListingProps> = async () => {
  const { posts, totalPages } = getPaginatedPosts(1, 10);

  return {
    props: {
      posts,
      totalPages,
    },
  };
};
