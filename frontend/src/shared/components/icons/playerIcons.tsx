import type { IconProps } from "@/shared/types";
import { SvgIcon } from "./SvgIcon";

export function PreviousIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className} isFilled>
      <path d="M6 5h2.5v14H6zM20 5v14L9.5 12z" />
    </SvgIcon>
  );
}

export function NextIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className} isFilled>
      <path d="M15.5 5H18v14h-2.5zM4 5l10.5 7L4 19z" />
    </SvgIcon>
  );
}

export function BigScreenIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
    </SvgIcon>
  );
}

export function SidePanelIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M15 4v16" />
    </SvgIcon>
  );
}
