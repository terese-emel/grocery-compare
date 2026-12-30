module.exports=[33592,a=>{"use strict";var b=a.i(7997),c=a.i(95936);a.i(70396);var d=a.i(73727),e=a.i(74043);a.s(["default",0,async function({params:a}){let{id:f}=await a,g=(0,e.T)(f);g||(0,d.notFound)();let h=(0,e.O)(f);return(0,b.jsxs)("main",{className:"mx-auto max-w-3xl px-6 py-10",children:[(0,b.jsx)(c.default,{href:`/products/${f}`,className:"text-green-600 hover:text-green-700",children:"← Back to product"}),(0,b.jsxs)("div",{className:"mt-6",children:[(0,b.jsx)("h1",{className:"text-3xl font-bold text-gray-900",children:"Compare prices"}),(0,b.jsx)("p",{className:"mt-2 text-gray-600",children:g.name})]}),(0,b.jsx)("div",{className:"mt-6 space-y-3",children:0===h.length?(0,b.jsx)("div",{className:"rounded-lg border bg-gray-50 p-6 text-center",children:(0,b.jsx)("p",{className:"text-gray-600",children:"No store prices available yet."})}):h.map((a,c)=>(0,b.jsxs)("div",{className:`flex items-center justify-between rounded-lg border p-4 ${0===c?"border-green-500 bg-green-50":"bg-white"}`,children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("p",{className:"font-semibold text-gray-900",children:a.store}),0===c&&(0,b.jsx)("span",{className:"text-sm text-green-700",children:"Cheapest option"})]}),(0,b.jsxs)("p",{className:"text-lg font-bold text-gray-900",children:["$",Number(a.price).toFixed(2)]})]},a.id))}),(0,b.jsx)(c.default,{href:`/products/${f}/offers`,className:"mt-6 inline-block rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700",children:"Add store price"})]})},"generateMetadata",0,async function({params:a}){let{id:b}=await a,c=(0,e.T)(b);return{title:c?`Compare ${c.name} Prices`:"Compare Prices",description:c?`Compare prices for ${c.name} across stores.`:"Compare grocery prices across stores."}}])},74043,a=>{"use strict";let b=new(a.i(85148)).default("grocery.sqlite");b.exec(`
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
    `).run(Number(a),c,d)},"v",0,function(a,c,d,e){return b.prepare("INSERT INTO products (name, price, image, store) VALUES (?, ?, ?, ?)").run(a,c,d,e)}],74043)},85148,(a,b,c)=>{b.exports=a.x("better-sqlite3-90e2652d1716b047",()=>require("better-sqlite3-90e2652d1716b047"))},1546,function(a){a.n(a.i(33592))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__1cft030jq-tpw._.js.map