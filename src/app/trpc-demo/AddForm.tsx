"use client";
import React, { FC, useActionState } from "react";
import { Label } from "@ui/label";
import { Input } from "@ui/input";
import { Button } from "@ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@ui/card";
import { createUser } from "./actions";
import { actionStateBuilder } from "@/lib/server-action";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Props = {
  createUser?: typeof createUser;
};

export const AddForm: FC<Props> = () => {
  const [state, formAction, isPending] = useActionState(
    createUser,
    actionStateBuilder.success({})
  );
  return (
    <Card>
      {state.code !== 0 && (
        <div className="mx-4">
          <Alert>
            <AlertTitle>Error</AlertTitle>{" "}
            <AlertDescription>{state.msg || "异常"}</AlertDescription>
          </Alert>
        </div>
      )}
      <CardHeader>
        <CardTitle>新增用户</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">姓名</Label>
            <Input id="name" name="name" required placeholder="如：张三" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="age">年龄</Label>
            <Input
              id="age"
              name="age"
              type="number"
              required
              placeholder="如：28"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">邮箱</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="如：demo@example.com"
            />
          </div>
          <Button type="submit" isLoading={isPending}>
            提交
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
