import { db } from "@/db";
import { usersTable } from "@/db/schema/user";
import { type InferSelectModel } from "drizzle-orm";
import { SearchForm } from "./SearchForm";
import { createUser, searchUsers } from "./actions";
import { Card, CardContent, CardHeader, CardTitle } from "@ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui/table";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AddForm } from "./AddForm";
import { Button } from "@/components/ui/button";

type User = InferSelectModel<typeof usersTable>;

async function getAllUsers(): Promise<User[]> {
  const users = await db.select().from(usersTable);
  return users;
}

export default async function Page() {
  const users = await getAllUsers();
  return (
    <>
      <ThemeToggle topRight />
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="text-2xl font-semibold">Server Actions 增/查 Demo</h1>
        <AddForm createUser={createUser} />
        <Card>
          <CardHeader>
            <CardTitle>按名称查询</CardTitle>
          </CardHeader>
          <CardContent>
            <SearchForm searchAction={searchUsers} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>当前用户（SSR 查询）</CardTitle>
          </CardHeader>
          <CardContent>
            <UsersList users={users} />
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function UsersList({ users }: { users: User[] }) {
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
              <Button >删除</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// SearchState 类型在 actions 与客户端组件中定义，这里无需重复定义
