"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ProductGrid({ products }) {
  const [query, setQuery] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );

  const [sortOrder, setSortOrder] = useState("default");

  const visibleProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });

  return (
    <>
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="mb-6 rounded-lg border px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Clear search
        </button>
      )}
      <select
        value={sortOrder}
        onChange={(event) => setSortOrder(event.target.value)}
        className="mb-6 rounded-lg border px-4 py-2"
      >
        <option value="default">Sort products</option>
        <option value="low">Price: Low to high</option>
        <option value="high">Price: High to low</option>
      </select>
      <input
        type="search"
        placeholder="Search products..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-6 w-full rounded-lg border px-4 py-3"
      />
      {filteredProducts.length === 0 && (
        <p className="rounded-lg bg-gray-100 p-6 text-center text-gray-600">
          No products found.
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
