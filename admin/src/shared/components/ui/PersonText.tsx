import type { PersonTextProps } from "@/shared/types";
import { Avatar } from "./Avatar";

export function PersonText({ name, note }: PersonTextProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Avatar name={name} className="bg-raised text-strong" />
      <span className="min-w-0">
        <span className="block truncate font-bold text-strong">{name}</span>
        <span className="block truncate text-sm text-soft">{note}</span>
      </span>
    </span>
  );
}
