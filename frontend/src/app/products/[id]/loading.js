export default function Loading() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="animate-pulse rounded-xl border bg-white p-8 shadow-sm">
        <div className="h-64 rounded-lg bg-gray-200" />
        <div className="mt-6 h-8 w-1/2 rounded bg-gray-200" />
        <div className="mt-4 h-6 w-1/4 rounded bg-gray-200" />
      </div>
    </main>
  );
}
