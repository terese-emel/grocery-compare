"use client";

export default function ProductsError({ reset }) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Something went wrong</h1>

      <p className="mt-3 text-gray-600">We could not load the products.</p>

      <button
        onClick={() => reset()}
        className="mt-6 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
      >
        Try again
      </button>
    </main>
  );
}
