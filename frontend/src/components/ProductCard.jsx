import Image from "next/image";
import Link from "next/link";
import DeleteButton from "./DeleteButton";

export default function ProductCard({ product }) {
  return (
    <article className="flex flex-col rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex h-40 w-full items-center justify-center rounded-lg bg-gray-100">
        {product.image ? (
          <Image
            src={product.image}
            alt={`Photo of ${product.name}`}
            width={180}
            height={140}
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <span className="text-6xl" role="img" aria-label="Shopping cart">
            🛒
          </span>
        )}
      </div>

      <h2 className="mt-4 text-xl font-semibold text-gray-900">
        {product.name}
      </h2>

      <p className="mt-2 text-gray-600">${product.price.toFixed(2)}</p>
      <p className="text-sm text-gray-500">
        Store: {product.store || "Unknown"}
      </p>

      <div className="mt-5 flex gap-3">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700 hover:bg-gray-100"
        >
          View details
        </Link>

        <Link
          href={`/products/${product.id}/compare`}
          className="rounded-lg bg-green-600 px-4 py-3 text-center font-semibold text-white hover:bg-green-700"
        >
          Compare prices
        </Link>
      </div>
      <div className="mt-4 flex gap-3">
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded-lg border border-green-600 px-3 py-2 text-sm text-green-700"
        >
          Edit
        </Link>

        <DeleteButton id={product.id} />
      </div>
    </article>
  );
}
