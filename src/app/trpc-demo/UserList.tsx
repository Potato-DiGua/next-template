"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/table";
import { Button } from "@ui/button";
import type { InferSelectModel } from "drizzle-orm";
import type { usersTable } from "@/db/schema/user";
import { useMutation } from "@tanstack/react-query";
import { useTRPC } from "@/hooks/use-trpc";

type User = InferSelectModel<typeof usersTable>;

export function UsersList({ users }: { users: User[] }) {
  const trpc = useTRPC();
  const { isPending, mutate, variables } = useMutation(
    trpc.user.delete.mutationOptions()
  );

  if (!users.length)
    return <p className="text-sm text-muted-foreground">暂无数据</p>;
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>姓名</TableHead>
          <TableHead>邮箱</TableHead>
          <TableHead>年龄</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((u) => (
          <TableRow key={u.id}>
            <TableCell>{u.name}</TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {u.email}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              {u.age}
            </TableCell>
            <TableCell className="text-sm text-muted-foreground">
              <Button
                isLoading={isPending && variables.id === u.id}
                onClick={() => mutate({ id: u.id })}
              >
                删除
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
