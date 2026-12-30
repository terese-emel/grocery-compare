"use client";

import { useActionState } from "react";
import FormCard from "../ui/FormCard";
import Input from "../ui/Input";
import ImageUpload from "../ui/ImageUpload";
import Button from "../ui/Button";

const initialState = {
  error: "",
  success: "",
};

export default function ProductForm({
  action,
  title = "Add product",
  submitLabel = "Add product",
  product = {},
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <FormCard title={title}>
      <form action={formAction} className="space-y-5">
        <Input
          id="name"
          name="name"
          label="Product name"
          placeholder="Milk"
          defaultValue={product.name || ""}
          required
        />

        <Input
          id="price"
          name="price"
          label="Price"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="2.50"
          defaultValue={product.price || ""}
          required
        />

        <Input
          id="store"
          name="store"
          label="Store"
          placeholder="ICA"
          defaultValue={product.store || ""}
          required
        />

        <ImageUpload
          initialName={product.image ? product.image.split("/").pop() : ""}
        />

        {state.error && <p className="text-sm text-red-600">{state.error}</p>}

        {state.success && (
          <p className="text-sm text-green-600">{state.success}</p>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : submitLabel}
        </Button>
      </form>
    </FormCard>
  );
}
