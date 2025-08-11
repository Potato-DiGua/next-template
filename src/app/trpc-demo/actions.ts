"use client";
import {
  ActionState,
  actionStateBuilder,
  safeAction,
} from "@/lib/server-action";
import { serverClient } from "@/lib/trpc";

export const createUser = safeAction(async (_prev, formData: FormData) => {
  const name = String(formData.get("name") ?? "").trim();
  const ageValue = Number(formData.get("age"));
  const email = String(formData.get("email") ?? "").trim();

  await serverClient.user.create.mutate({ name, age: ageValue, email });

  return actionStateBuilder.success({});
});

type SearchState = Array<{
  id: number;
  name: string;
  age: number;
  email: string;
}>;

export const searchUsers = safeAction(
  async (
    _prevState: ActionState<SearchState | undefined>,
    formData: FormData
  ) => {
    try {
      const q = String(formData.get("q") ?? "").trim();
      const rows = await serverClient.user.search.query({ name: q });
      if (rows.length === 0) {
        return actionStateBuilder.error("搜索无数据");
      }
      return actionStateBuilder.success(rows as SearchState);
    } catch (error) {
      console.error(error);
      return actionStateBuilder.error("查询失败");
    }
  }
);
