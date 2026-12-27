import type { IconProps } from "@/shared/types";
import { SvgIcon } from "./SvgIcon";

export function SearchIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgIcon>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </SvgIcon>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="m15 6-6 6 6 6" />
    </SvgIcon>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="m9 6 6 6-6 6" />
    </SvgIcon>
  );
}
