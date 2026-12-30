import ProductForm from "@/components/products/ProductForm";
import { createProduct } from "@/actions/productActions";

export default function AddProductPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <ProductForm
        action={createProduct}
        title="Add product"
        submitLabel="Add product"
      />
    </main>
  );
}
