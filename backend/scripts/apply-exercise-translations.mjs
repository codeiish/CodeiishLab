import mongoose from "mongoose";
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("usage: bun apply-exercise-translations.mjs <file.json>");
  process.exit(1);
}
const map = JSON.parse(readFileSync(file, "utf-8"));

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;

let n = 0;
for (const [id, fields] of Object.entries(map)) {
  const res = await db.collection("exercises").updateOne({ _id: new mongoose.Types.ObjectId(id) }, { $set: fields });
  if (res.matchedCount === 0) console.warn(`[warn] exercise ${id} not found`);
  else n++;
}
console.log(`exercises: updated ${n}/${Object.keys(map).length}`);
process.exit(0);
