module.exports=[(()=>{"use strict";return[18409,a=>{var b=a.i(43489);a.n(b)},32366,a=>{var b=a.i(7997),c=a.i(18409),c=c,d=a.i(95936);a.i(70396);var e=a.i(73727),f=a.i(74043);a.s(["default",0,async function({params:a}){let{id:g}=await a,h=(0,f.T)(g);return h||(0,e.notFound)(),(0,b.jsxs)("main",{className:"mx-auto max-w-3xl px-6 py-10",children:[(0,b.jsx)(d.default,{href:"/products",className:"text-green-600 hover:text-green-700",children:"← Back to products"}),(0,b.jsxs)("article",{className:"mt-6 overflow-hidden rounded-xl border bg-white shadow-sm",children:[(0,b.jsx)("div",{className:"flex h-72 items-center justify-center bg-gray-100",children:h.image?(0,b.jsx)(c.Image,{src:h.image,alt:h.name,width:300,height:240,className:"h-full w-full object-contain p-6"}):(0,b.jsx)("span",{className:"text-7xl",role:"img","aria-label":"Shopping cart",children:"🛒"})}),(0,b.jsxs)("div",{className:"p-6",children:[(0,b.jsx)("h1",{className:"text-3xl font-bold text-gray-900",children:h.name}),(0,b.jsx)("p",{className:"mt-3 text-gray-600",children:"Product information and description go here."}),(0,b.jsx)(d.default,{href:`/products/${g}/compare`,className:"mt-6 inline-block rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700",children:"Compare prices"})]})]})]})},"generateMetadata",0,async function({params:a}){let{id:b}=await a,c=(0,f.T)(b);return{title:c?c.name:"Product not found",description:c?`View details for ${c.name}.`:"This product could not be found."}}],32366)},74043,a=>{let b=new(a.i(85148)).default("grocery.sqlite");b.exec(`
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
    `).run(Number(a),c,d)},"v",0,function(a,c,d,e){return b.prepare("INSERT INTO products (name, price, image, store) VALUES (?, ?, ?, ?)").run(a,c,d,e)}],74043)}]})(),85148,(a,b,c)=>{b.exports=a.x("better-sqlite3-90e2652d1716b047",()=>require("better-sqlite3-90e2652d1716b047"))},43489,(a,b,c)=>{let{createClientModuleProxy:d}=a.r(11857);a.n(d("[project]/node_modules/next/dist/client/image-component.js"))},31678,function(a){a.n(a.i(32366))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__19rkx-of3c2qq._.js.map