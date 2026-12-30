import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Product not found</h1>

      <p className="mt-3 text-gray-600">
        We could not find the product you requested.
      </p>

      <Link
        href="/products"
        className="mt-6 rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
      >
        Back to products
      </Link>
    </main>
  );
}
