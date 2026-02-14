import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav data-testid="pagination" className="mt-10 flex flex-wrap items-center gap-3">
      {currentPage > 1 && (
        <Link
          href={currentPage === 2 ? basePath : `${basePath}/${currentPage - 1}`}
          data-testid="pagination-prev"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Previous
        </Link>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={page === 1 ? basePath : `${basePath}/${page}`}
          data-testid={`pagination-page-${page}`}
          className={`rounded-full border px-4 py-2 text-sm font-medium ${
            page === currentPage
              ? "border-indigo-500 text-indigo-600 dark:border-indigo-400 dark:text-indigo-300"
              : "border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          {page}
        </Link>
      ))}
      {currentPage < totalPages && (
        <Link
          href={`${basePath}/${currentPage + 1}`}
          data-testid="pagination-next"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Next
        </Link>
      )}
    </nav>
  );
}
