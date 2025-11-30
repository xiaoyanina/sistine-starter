import type { Config } from "drizzle-kit";
import * as dotenv from "dotenv";
import { resolve } from "path";

// ⭐ 更稳：用 __dirname 指向 drizzle.config.ts 所在目录
const envPath = resolve(__dirname, ".env.local");
const result = dotenv.config({ path: envPath, override: true });

// （可选）诊断信息，保留也行
if (process.env.NODE_ENV !== "production") {
  if (result.error) {
    console.warn("⚠️ Warning: Could not load .env.local:", result.error.message);
  } else {
    console.log("✅ Loaded .env.local successfully");
  }

  if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL is not set! Check .env.local");
  } else {
    const preview = process.env.DATABASE_URL.slice(0, 50) + "...";
    console.log("📦 DATABASE_URL preview:", preview);
  }
}

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!, // ⭐ 不要兜底 host
  },
} satisfies Config;
