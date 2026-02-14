import type { GetStaticPaths, GetStaticProps } from "next";
import { NextSeo } from "next-seo";
import Layout from "../../components/Layout";
import Pagination from "../../components/Pagination";
import PostCard from "../../components/PostCard";
import { getPaginatedPosts, getAllPosts, PostSummary } from "../../lib/posts";

interface BlogPageProps {
  posts: PostSummary[];
  totalPages: number;
  currentPage: number;
}

export default function BlogPage({ posts, totalPages, currentPage }: BlogPageProps) {
  return (
    <Layout>
      <NextSeo
        title={`Blog Page ${currentPage} | Recipe Blog`}
        description="Browse all blog posts with performance, SEO, and MDX tips."
        openGraph={{
          title: `Blog Page ${currentPage} | Recipe Blog`,
          description: "Browse all blog posts with performance, SEO, and MDX tips.",
          url: `http://localhost:3000/blog/${currentPage}`,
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
            Page {currentPage} of {totalPages}
          </p>
        </div>
        <div data-testid="post-list" className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const totalPages = Math.ceil(getAllPosts().length / 10);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (page) => page > 1
  );

  return {
    paths: pages.map((page) => ({ params: { page: String(page) } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BlogPageProps> = async ({ params }) => {
  const pageParam = Array.isArray(params?.page) ? params?.page[0] : params?.page;
  const currentPage = Number(pageParam ?? 1);
  const { posts, totalPages } = getPaginatedPosts(currentPage, 10);

  return {
    props: {
      posts,
      totalPages,
      currentPage,
    },
  };
};
