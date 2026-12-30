import db from "./db";

export function getProducts() {
  return db.prepare("SELECT * FROM products ORDER BY id DESC").all();
}

export function addProduct(name, price, image, store) {
  return db
    .prepare(
      "INSERT INTO products (name, price, image, store) VALUES (?, ?, ?, ?)",
    )
    .run(name, price, image, store);
}

export function deleteProduct(id) {
  return db.prepare("DELETE FROM products WHERE id = ?").run(id);
}

export function getProductById(id) {
  return db.prepare("SELECT * FROM products WHERE id = ?").get(Number(id));
}

export function updateProduct(id, name, price, image, store) {
  return db
    .prepare(
      `
      UPDATE products
      SET name = ?, price = ?, image = ?, store = ?
      WHERE id = ?
    `,
    )
    .run(name, price, image, store, Number(id));
}

export function getOffersByProductId(productId) {
  return db
    .prepare(
      `
      SELECT *
      FROM offers
      WHERE product_id = ?
      ORDER BY price ASC
    `,
    )
    .all(Number(productId));
}

export function addOffer(productId, store, price) {
  return db
    .prepare(
      `
      INSERT INTO offers (product_id, store, price)
      VALUES (?, ?, ?)
    `,
    )
    .run(Number(productId), store, price);
}
