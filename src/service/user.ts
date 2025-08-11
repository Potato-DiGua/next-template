import { container, injectable } from "tsyringe";
import { usersTable } from "@/db/schema/user";
import { eq, like } from "drizzle-orm";
import { getMsg } from "@/lib/test";
import { DBClient } from "./db-client";

console.log(
  "UserService",
  typeof window === "undefined" ? "server" : "client",
  process.env.npm_lifecycle_event,
  container.isRegistered("db"),
  "msg",
  getMsg(),
  process.env.NEXT_RUNTIME
);

@injectable()
export class UserService {
  constructor(private dbClient: DBClient) {
    console.log("UserService-constructor");
  }

  async insert(value: typeof usersTable.$inferInsert) {
    return (
      await this.dbClient
        .getClient()
        .insert(usersTable)
        .values(value)
        .returning()
    )[0];
  }

  search(name: string) {
    return this.dbClient
      .getClient()
      .select()
      .from(usersTable)
      .where(like(usersTable.name, `%${name}%`));
  }

  async delete(id: number) {
    const rows = await this.dbClient
      .getClient()
      .delete(usersTable)
      .where(eq(usersTable.id, id));
    return rows.rowsAffected === 1;
  }
}
