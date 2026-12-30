export default function Loading() {
  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <div className="animate-pulse rounded-xl border bg-white p-6 shadow-sm">
        <div className="mb-6 h-9 w-48 rounded bg-gray-200" />
        <div className="mb-5 h-10 rounded bg-gray-200" />
        <div className="mb-5 h-10 rounded bg-gray-200" />
        <div className="h-10 w-32 rounded bg-gray-200" />
      </div>
    </main>
  );
}
