import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export async function uploadImage(file) {
  if (!(file instanceof File) || file.size === 0) {
    return null;
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG, and WebP images are allowed.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be smaller than 5MB.");
  }

  const extension = file.name.split(".").pop();
  const filename = `${crypto.randomUUID()}.${extension}`;
  const folder = path.join(process.cwd(), "public/uploads");

  await fs.mkdir(folder, { recursive: true });

  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(folder, filename), bytes);

  return `/uploads/${filename}`;
}
