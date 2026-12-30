import Database from "better-sqlite3";

const db = new Database("grocery.sqlite");

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT,
    store TEXT
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    store TEXT NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
  )
`);

try {
  db.exec("ALTER TABLE products ADD COLUMN image TEXT");
} catch (error) {
  // Column already exists.
}

try {
  db.exec("ALTER TABLE products ADD COLUMN store TEXT");
} catch {
  // Column already exists.
}

export default db;
