import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { readdirSync } from "fs";
import { join } from "path";
// 根据 NODE_ENV 加载不同的 .env 文件
import { config as dotenvConfig } from "dotenv";
import { existsSync } from "fs";
import { resolve } from "path";

const env = process.env.NODE_ENV || "development";
const envFile = `.env.${env}`;
const envPath = resolve(process.cwd(), envFile);

if (existsSync(envPath)) {
  dotenvConfig({ path: envPath });
  console.log(`已加载环境变量文件: ${envFile}`);
} else {
  throw new Error(`未找到任何环境变量文件: ${envFile}`);
}

// 自动扫描 src/db/schema 目录下所有 .ts 文件，生成 schema 路径列表
const schemaDir = join(__dirname, "src/db/schema");
const schemaFiles = readdirSync(schemaDir)
  .filter((file) => file.endsWith(".ts"))
  .map((file) => `./src/db/schema/${file}`);

console.log(`自动注入如下数据表：${schemaFiles.join(",")}`);

export default defineConfig({
  out: "./drizzle",
  schema: schemaFiles,
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DB_FILE_NAME!,
  },
});
