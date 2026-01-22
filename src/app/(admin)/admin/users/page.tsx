"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DataTable } from "@/components/shared/data-table";
import { Pagination } from "@/components/shared/pagination";
import { PageHeader } from "@/components/shared/page-header";
import { useUsers } from "@/hooks/use-users";
import { useDebounce } from "@/hooks/use-debounce";
import { formatDate } from "@/lib/utils";
import { ROUTES, ADMIN_ITEMS_PER_PAGE } from "@/lib/constants";
import type { User } from "@/types";

const roleColors: Record<string, string> = {
  buyer: "bg-blue-500",
  seller: "bg-green-500",
  admin: "bg-purple-500",
};

export default function AdminUsersPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<string>("all");

  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading } = useUsers({
    page,
    limit: ADMIN_ITEMS_PER_PAGE,
    search: debouncedSearch || undefined,
    role: role !== "all" ? role : undefined,
  });

  const columns = [
    {
      key: "user",
      header: "User",
      cell: (user: User) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      cell: (user: User) => (
        <Badge className={roleColors[user.role]}>{user.role}</Badge>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (user: User) => {
        if (user.role === "seller") {
          const seller = user as any;
          return seller.isVerified ? (
            <Badge variant="outline" className="border-green-500 text-green-500">
              Verified
            </Badge>
          ) : (
            <Badge variant="secondary">Unverified</Badge>
          );
        }
        return <span className="text-muted-foreground">—</span>;
      },
    },
    {
      key: "joined",
      header: "Joined",
      cell: (user: User) => formatDate(user.createdAt),
    },
    {
      key: "actions",
      header: "",
      cell: (user: User) => (
        <Button variant="ghost" size="sm" asChild>
          <Link href={ROUTES.ADMIN_USER_DETAIL(user.id)}>View</Link>
        </Button>
      ),
      className: "w-20",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage platform users"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>
        <Select
          value={role}
          onValueChange={(value) => {
            setRole(value);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="buyer">Buyers</SelectItem>
            <SelectItem value="seller">Sellers</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="No users found"
        onRowClick={(user) => router.push(ROUTES.ADMIN_USER_DETAIL(user.id))}
      />

      {data?.meta && data.meta.totalPages > 1 && (
        <Pagination
          currentPage={data.meta.page}
          totalPages={data.meta.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
