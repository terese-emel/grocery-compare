export default function Loading() {
  return (
    <main className="py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6 h-9 w-40 animate-pulse rounded bg-gray-200" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-xl bg-gray-200"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
