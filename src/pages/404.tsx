import Layout from "../components/Layout";

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Page not found</h1>
        <p data-testid="not-found-message" className="text-slate-600 dark:text-slate-300">
          Sorry, we couldn&apos;t find the page you were looking for.
        </p>
      </div>
    </Layout>
  );
}
