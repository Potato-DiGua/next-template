import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";

const databaseUrl = process.env.DB_FILE_NAME!;
if (!databaseUrl) {
  throw new Error("数据库文件地址不能为空");
} else {
  console.log(`databaseUrl: ${databaseUrl}`);
}

const client = createClient({ url: databaseUrl });

export const db = drizzle(client);

export type DbInstance = typeof db;
