import "reflect-metadata";
import { router } from "./trpc";
import { testRouter } from "./test";
import { userRouter } from "./user";

export const appRouter = router({
  test: testRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;
