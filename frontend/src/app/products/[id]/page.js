import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  return {
    title: product ? product.name : "Product not found",
    description: product
      ? `View details for ${product.name}.`
      : "This product could not be found.",
  };
}
export default async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <Link href="/products" className="text-green-600 hover:text-green-700">
        ← Back to products
      </Link>

      <article className="mt-6 overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="flex h-72 items-center justify-center bg-gray-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={240}
              className="h-full w-full object-contain p-6"
            />
          ) : (
            <span className="text-7xl" role="img" aria-label="Shopping cart">
              🛒
            </span>
          )}
        </div>

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

          <p className="mt-3 text-gray-600">
            Product information and description go here.
          </p>

          <Link
            href={`/products/${id}/compare`}
            className="mt-6 inline-block rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
          >
            Compare prices
          </Link>
        </div>
      </article>
    </main>
  );
}
