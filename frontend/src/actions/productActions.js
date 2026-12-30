"use server";

import { uploadImage } from "@/lib/uploadImage";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  addProduct,
  deleteProduct,
  updateProduct,
  getProductById,
} from "@/lib/products";

export async function createProduct(previousState, formData) {
  const name = formData.get("name")?.toString().trim();
  const price = Number(formData.get("price"));
  const imageFile = formData.get("image");

  if (!name) {
    return { error: "Product name is required" };
  }

  if (!Number.isFinite(price) || price <= 0) {
    return { error: "Price must be greater than zero" };
  }

  let imageUrl = await uploadImage(imageFile);

  const store = formData.get("store")?.toString().trim();

  if (!store) {
    return { error: "Store is required" };
  }

  addProduct(name, price, imageUrl, store);

  redirect("/products");
}

export async function removeProduct(id) {
  deleteProduct(id);
  revalidatePath("/products");
}

export async function editProduct(id, previousState, formData) {
  const existingProduct = getProductById(id);

  if (!existingProduct) {
    return {
      error: "Product not found.",
    };
  }

  const name = formData.get("name")?.toString().trim();
  const price = Number(formData.get("price"));
  const store = formData.get("store")?.toString().trim();

  if (!name || !store || !Number.isFinite(price) || price <= 0) {
    return {
      error: "Name, store, and a valid price are required.",
    };
  }

  const imageFile = formData.get("image");
  const newImage = await uploadImage(imageFile);

  const imageValue = newImage || existingProduct.image;

  updateProduct(id, name, price, imageValue, store);

  return {
    success: "Product updated successfully.",
  };
}
