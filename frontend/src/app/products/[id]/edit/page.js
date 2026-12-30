import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import { editProduct } from "@/actions/productActions";
import ProductForm from "@/components/products/ProductForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  return {
    title: product ? `Edit ${product.name}` : "Edit Product",
    description: "Edit product information.",
  };
}
export default async function EditProductPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <ProductForm
        action={editProduct.bind(null, id)}
        product={product}
        title="Edit Product"
        submitLabel="Save Changes"
      />
    </main>
  );
}
