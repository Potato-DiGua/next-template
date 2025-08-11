"use client";
import { useActionState } from "react";
import { Button } from "@ui/button";
import { Input } from "@ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/table";
import { Card, CardContent } from "@ui/card";
import type { searchUsers } from "./actions";
import { actionStateBuilder } from "@/lib/server-action";

export function SearchForm({
  searchAction,
}: {
  searchAction: typeof searchUsers;
}) {
  const [state, formAction, isPending] = useActionState(
    searchAction,
    actionStateBuilder.success([])
  );

  return (
    <div className="space-y-3">
      <form action={formAction} className="flex gap-2">
        <Input name="q" placeholder="输入姓名关键词" className="flex-1" />
        <Button className="w-20" type="submit" isLoading={isPending}>
          查询
        </Button>
      </form>
      {state.code !== 0 && (
        <p className="text-sm text-red-600">{state.msg || "服务器异常"}</p>
      )}
      {!!state.data?.length && (
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>姓名</TableHead>
                  <TableHead>邮箱</TableHead>
                  <TableHead>年龄</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.data?.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {u.email}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {u.age}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
