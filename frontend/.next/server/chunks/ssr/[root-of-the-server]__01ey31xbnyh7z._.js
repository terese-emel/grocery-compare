module.exports=[717,(a,b,c)=>{"use strict";b.exports=a.r(24951).vendored["react-rsc"].React},74043,a=>{"use strict";let b=new(a.i(85148)).default("grocery.sqlite");b.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT,
    store TEXT
  )
`),b.exec(`
  CREATE TABLE IF NOT EXISTS offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    store TEXT NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
  )
`);try{b.exec("ALTER TABLE products ADD COLUMN image TEXT")}catch(a){}try{b.exec("ALTER TABLE products ADD COLUMN store TEXT")}catch{}a.s(["O",0,function(a){return b.prepare(`
      SELECT *
      FROM offers
      WHERE product_id = ?
      ORDER BY price ASC
    `).all(Number(a))},"Q",0,function(a,c,d,e,f){return b.prepare(`
      UPDATE products
      SET name = ?, price = ?, image = ?, store = ?
      WHERE id = ?
    `).run(c,d,e,f,Number(a))},"T",0,function(a){return b.prepare("SELECT * FROM products WHERE id = ?").get(Number(a))},"_",0,function(){return b.prepare("SELECT * FROM products ORDER BY id DESC").all()},"k",0,function(a){return b.prepare("DELETE FROM products WHERE id = ?").run(a)},"u",0,function(a,c,d){return b.prepare(`
      INSERT INTO offers (product_id, store, price)
      VALUES (?, ?, ?)
    `).run(Number(a),c,d)},"v",0,function(a,c,d,e){return b.prepare("INSERT INTO products (name, price, image, store) VALUES (?, ?, ?, ?)").run(a,c,d,e)}],74043)},85148,(a,b,c)=>{b.exports=a.x("better-sqlite3-90e2652d1716b047",()=>require("better-sqlite3-90e2652d1716b047"))},70406,(a,b,c)=>{b.exports=a.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},20635,(a,b,c)=>{b.exports=a.x("next/dist/server/app-render/action-async-storage.external.js",()=>require("next/dist/server/app-render/action-async-storage.external.js"))},24725,(a,b,c)=>{b.exports=a.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},56704,(a,b,c)=>{b.exports=a.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(a,b,c)=>{b.exports=a.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},59043,(a,b,c)=>{b.exports=a.x("next/dist/server/runtime-reacts.external.js",()=>require("next/dist/server/runtime-reacts.external.js"))},81111,(a,b,c)=>{b.exports=a.x("node:stream",()=>require("node:stream"))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__01ey31xbnyh7z._.js.map