"use client";
import { FC, ReactNode, useState } from "react";
import { createClient } from "@/lib/trpc";
import { getQueryClient } from "@/lib/query-client";
import { TRPCProvider } from "@/hooks/use-trpc";

export interface Props {
  children: ReactNode;
}

export const MyTrpcProvider: FC<Props> = (props) => {
  const queryClient = getQueryClient();
  const [trpcClient] = useState(() => createClient());

  return (
    <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
      {props.children}
    </TRPCProvider>
  );
};
