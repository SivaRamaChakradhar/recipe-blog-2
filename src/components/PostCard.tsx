import Link from "next/link";
import { PostSummary } from "../lib/posts";

interface PostCardProps {
  post: PostSummary;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article
      data-testid={`post-card-${post.slug}`}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          {post.date}
        </p>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          {post.title}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
      </div>
      <div className="mt-4">
        <Link
          href={`/posts/${post.slug}`}
          data-testid={`read-more-${post.slug}`}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-300"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
