import type { IconProps } from "@/shared/types";
import { SvgIcon } from "./SvgIcon";

export function DashboardIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <rect width="7" height="9" x="3" y="3" rx="1.6" />
      <rect width="7" height="5" x="14" y="3" rx="1.6" />
      <rect width="7" height="9" x="14" y="12" rx="1.6" />
      <rect width="7" height="5" x="3" y="16" rx="1.6" />
    </SvgIcon>
  );
}
