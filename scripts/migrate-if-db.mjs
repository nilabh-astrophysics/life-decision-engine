import { execFileSync } from "node:child_process";

if (!process.env.DATABASE_URL) {
  console.log("DATABASE_URL is not set. Skipping Prisma migration.");
  process.exit(0);
}

try {
  const npx = process.platform === "win32" ? "npx.cmd" : "npx";
  execFileSync(npx, ["prisma", "migrate", "deploy"], {
    stdio: "inherit"
  });
} catch (error) {
  console.warn("Prisma migration failed. Continuing without blocking deploy.");
  console.warn(error);
}
