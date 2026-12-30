"use client";

import { removeProduct } from "@/actions/productActions";

export default function DeleteButton({ id }) {
  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (confirmed) {
      removeProduct(id);
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
    >
      Delete
    </button>
  );
}
