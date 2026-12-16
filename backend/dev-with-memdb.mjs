import { MongoMemoryServer } from "mongodb-memory-server";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";

// Fixed dbPath — data survives across restarts instead of being wiped like a
// true in-memory run. Only `bun run reset-db` (or deleting .mongo-data) clears it.
const dbPath = join(dirname(fileURLToPath(import.meta.url)), ".mongo-data");
mkdirSync(dbPath, { recursive: true });

const mongod = await MongoMemoryServer.create({ instance: { port: 27117, dbName: "codingo", dbPath, storageEngine: "wiredTiger" } });
const uri = mongod.getUri("codingo");
console.log("[memdb] Mongo ready at", uri, "(persisted in .mongo-data)");

const child = spawn("bun", ["--watch", "src/index.ts"], {
  stdio: "inherit",
  env: {
    ...process.env,
    MONGODB_URI: uri,
    JWT_SECRET: process.env.JWT_SECRET ?? "dev-only-insecure-secret-change-me",
    FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:3950",
    // Windows reserves 3940-4039 for Hyper-V after some reboots, which blocks
    // the old default of 4000 with EACCES — 4500 sits outside every excluded
    // range `netsh interface ipv4 show excludedportrange protocol=tcp` reports.
    PORT: process.env.PORT ?? "4500",
  },
  shell: true,
});

child.on("exit", async (code) => {
  await mongod.stop();
  process.exit(code ?? 0);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, async () => {
    child.kill(sig);
    await mongod.stop();
    process.exit(0);
  });
}
