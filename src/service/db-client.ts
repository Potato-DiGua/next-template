import { injectable } from "tsyringe";
import { db } from "@/db";

@injectable()
export class DBClient {
  constructor() {}
  getClient() {
    return db;
  }
}
