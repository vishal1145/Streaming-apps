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

export function ExitBigScreenIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />
    </SvgIcon>
  );
}

export function VolumeIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
    </SvgIcon>
  );
}

export function MutedIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5" />
    </SvgIcon>
  );
}

export function SettingsIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 7h9M19 7h1M4 17h1M11 17h9" />
      <circle cx="16" cy="7" r="2.5" />
      <circle cx="8" cy="17" r="2.5" />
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
