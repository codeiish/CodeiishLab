import mongoose from "mongoose";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(dir, "translations-fa.json"), "utf-8"));

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;

async function applyAll(collection, map) {
  let n = 0;
  for (const [id, fields] of Object.entries(map)) {
    const res = await db.collection(collection).updateOne({ _id: new mongoose.Types.ObjectId(id) }, { $set: fields });
    if (res.matchedCount === 0) console.warn(`[warn] ${collection} ${id} not found`);
    else n++;
  }
  console.log(`${collection}: updated ${n}/${Object.keys(map).length}`);
}

await applyAll("courses", data.courses);
await applyAll("units", data.units);
await applyAll("lessons", data.lessons);

process.exit(0);
