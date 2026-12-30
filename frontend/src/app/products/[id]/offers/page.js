import { notFound, redirect } from "next/navigation";
import { addOffer, getProductById } from "@/lib/products";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  return {
    title: product ? `Add Price for ${product.name}` : "Add Store Price",
    description: "Add a store price for this product.",
  };
}
export default async function AddOfferPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  async function handleSubmit(formData) {
    "use server";

    const store = formData.get("store")?.toString().trim();
    const price = Number(formData.get("price"));

    if (!store || !Number.isFinite(price) || price <= 0) {
      return;
    }

    addOffer(id, store, price);
    redirect(`/products/${id}`);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <Link href={`/products/${id}`} className="text-green-600">
        ← Back to product
      </Link>

      <h1 className="mb-6 mt-6 text-3xl font-bold">Add store price</h1>

      <form
        action={handleSubmit}
        className="space-y-5 rounded-xl border bg-white p-6 shadow-sm"
      >
        <div>
          <label htmlFor="store" className="mb-1 block font-medium">
            Store
          </label>
          <input
            id="store"
            name="store"
            placeholder="ICA"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="price" className="mb-1 block font-medium">
            Price
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="2.50"
            required
            className="w-full rounded-lg border px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
        >
          Add offer
        </button>
      </form>
    </main>
  );
}
