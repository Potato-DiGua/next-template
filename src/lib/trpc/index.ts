import type { AppRouter } from "@/server";
import { createTRPCClient, httpBatchLink } from "@trpc/client";


export function createClient() {
  return createTRPCClient<AppRouter>({
    links: [
      httpBatchLink({
        url: "http://localhost:3000/api/trpc",
      }),
    ],
  });
}

export const serverClient = createClient();
