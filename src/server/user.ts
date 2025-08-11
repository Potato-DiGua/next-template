import { container } from "tsyringe";
import { publicProcedure, router } from "./trpc";
import { z } from "zod";
import { UserService } from "@/service/user";

export const userRouter = router({
  search: publicProcedure
    .input(
      z.object({
        name: z.string().nullish().describe("姓名"),
      })
    )
    .query(async ({ input }) => {
      const { name } = input;
      return await container.resolve(UserService).search(name || "");
    }),
  create: publicProcedure
    .input(
      z.object({
        name: z.string("请输入有效的姓名").describe("姓名"),
        email: z.email("请输入有效的邮箱地址").describe("邮箱"),
        age: z.number("请输入有效的年龄信息").describe("年龄"),
      })
    )
    .mutation(async ({ input }) => {
      const userService = container.resolve(UserService);
      const { name, email, age } = input;
      const data = await userService.insert({ name, email, age });
      return {
        success: true,
        user: data,
      };
    }),
  delete: publicProcedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const userService = container.resolve(UserService);
      const { id } = input;
      const result = await userService.delete(id);
      return { result };
    }),
});
