import type { BodyOf, DataOf } from "@/core/http";

export type Admin = DataOf<"/admin/admins">[number];

export type AdminInvite = BodyOf<"/admin/admins", "post">;

export type RoleChange = Readonly<{ adminId: string; role: Admin["role"] }>;
