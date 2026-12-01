// Gives every product without a number (code) one: 1, 2, 3, … shown on the site
// as "Šifra: 0001". Products are numbered category by category (fontane first),
// and inside a category in the order they were added. TEST products are skipped.
//
// The products collection needs the `code` field first: import
// pocketbase/pb_schema.json (with "Merge with the existing collections" on).
//
// Run from the project folder:
//
//   node scripts/number-products.mjs --dry-run
//   node scripts/number-products.mjs
//
// --dry-run only prints the numbers it would give, without logging in or
// changing anything. Safe to run twice: products that already have a number
// keep it, the new ones continue after the highest number.

import PocketBase from "pocketbase";
import { loginAsSuperuser } from "./pocketbase-login.mjs";

const dryRun = process.argv.includes("--dry-run");

const CATEGORIES = ["fontane", "korita", "palcki", "zivali", "angelcki", "kipci", "stebri"];

// Reading is open to everyone, so the dry run doesn't need a login
let pb;
if (dryRun) {
  process.loadEnvFile(".env.local");
  pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL);
} else {
  pb = await loginAsSuperuser();
}

if (!dryRun) {
  const collection = await pb.collections.getOne("products");
  if (!collection.fields.some((field) => field.name === "code")) {
    console.error(
      'The products collection has no "code" field yet. Import pocketbase/pb_schema.json first.',
    );
    process.exit(1);
  }
}

const products = await pb.collection("products").getFullList({
  sort: "created",
  expand: "category",
});

const isTest = (product) => product.product_name.startsWith("TEST");
const categoryOf = (product) => product.expand?.category?.category;

let lastCode = Math.max(0, ...products.map((product) => product.code ?? 0));

// The products that still need a number, category by category
const toNumber = [];
for (const key of CATEGORIES) {
  for (const product of products) {
    if (categoryOf(product) === key && !product.code && !isTest(product)) {
      toNumber.push(product);
    }
  }
}

if (toNumber.length === 0) {
  console.log("Every product already has a number.");
  process.exit(0);
}

for (const product of toNumber) {
  lastCode++;
  const code = String(lastCode).padStart(4, "0");
  console.log(`${code}  ${categoryOf(product).padEnd(9)} ${product.product_name}`);

  if (!dryRun) {
    await pb.collection("products").update(product.id, { code: lastCode });
  }
}

console.log(
  dryRun
    ? `\n${toNumber.length} products would get a number. Nothing was changed.`
    : `\nDone: ${toNumber.length} products got a number.`,
);
