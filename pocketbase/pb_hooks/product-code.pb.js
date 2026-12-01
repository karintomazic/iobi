/// <reference path="../pb_data/types.d.ts" />

// Gives a new product the next free number (code) when the client leaves it empty.
// Runs inside PocketBase. Put this file in the server's pb_hooks folder.
onRecordCreate((e) => {
  if (!e.record.getInt("code")) {
    const result = new DynamicModel({ last: 0 });
    $app.db().newQuery("SELECT COALESCE(MAX(code), 0) AS last FROM products").one(result);
    e.record.set("code", result.last + 1);
  }

  e.next();
}, "products");
