import type { Admin } from "./admin";

export type AdminTableProps = Readonly<{ admins: readonly Admin[] }>;

export type AdminProps = Readonly<{ admin: Admin }>;

export type InviteDialogProps = Readonly<{ isOpen: boolean; onClose: () => void }>;
