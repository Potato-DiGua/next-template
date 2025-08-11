"use server";
import { revalidatePath } from "next/cache";
import { UserService } from "@/service/user";
import { container } from "tsyringe";
import {
  ActionState,
  actionStateBuilder,
  safeAction,
} from "@/lib/server-action";

export const createUser = safeAction(async (_prev, formData: FormData) => {
  const userService = container.resolve(UserService);
  console.log(userService);
  const name = String(formData.get("name") ?? "").trim();
  const ageValue = Number(formData.get("age"));
  const email = String(formData.get("email") ?? "").trim();

  if (!name || !email || Number.isNaN(ageValue)) {
    return actionStateBuilder.error("参数异常");
  }

  await userService.insert({ name, age: ageValue, email });

  revalidatePath("/server-demo");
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
      const userService = container.resolve(UserService);
      const q = String(formData.get("q") ?? "").trim();
      if (!q) {
        return actionStateBuilder.success([]);
      }
      const rows = await userService.search(q);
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
