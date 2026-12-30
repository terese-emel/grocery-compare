import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, getOffersByProductId } from "@/lib/products";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  return {
    title: product ? `Compare ${product.name} Prices` : "Compare Prices",
    description: product
      ? `Compare prices for ${product.name} across stores.`
      : "Compare grocery prices across stores.",
  };
}
export default async function ComparePricesPage({ params }) {
  const { id } = await params;

  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const offers = getOffersByProductId(id);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <Link
        href={`/products/${id}`}
        className="text-green-600 hover:text-green-700"
      >
        ← Back to product
      </Link>

      <div className="mt-6">
        <h1 className="text-3xl font-bold text-gray-900">Compare prices</h1>

        <p className="mt-2 text-gray-600">{product.name}</p>
      </div>

      <div className="mt-6 space-y-3">
        {offers.length === 0 ? (
          <div className="rounded-lg border bg-gray-50 p-6 text-center">
            <p className="text-gray-600">No store prices available yet.</p>
          </div>
        ) : (
          offers.map((offer, index) => (
            <div
              key={offer.id}
              className={`flex items-center justify-between rounded-lg border p-4 ${
                index === 0 ? "border-green-500 bg-green-50" : "bg-white"
              }`}
            >
              <div>
                <p className="font-semibold text-gray-900">{offer.store}</p>

                {index === 0 && (
                  <span className="text-sm text-green-700">
                    Cheapest option
                  </span>
                )}
              </div>

              <p className="text-lg font-bold text-gray-900">
                ${Number(offer.price).toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>

      <Link
        href={`/products/${id}/offers`}
        className="mt-6 inline-block rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
      >
        Add store price
      </Link>
    </main>
  );
}
