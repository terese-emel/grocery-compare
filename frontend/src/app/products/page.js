import Container from "@/components/ui/Container";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/products";

export default function ProductsPage() {
  const products = getProducts();

  return (
    <main className="py-10">
      <Container>
        <h1 className="mb-6 text-3xl font-bold">Products</h1>
        <ProductGrid products={products} />
      </Container>
    </main>
  );
}
