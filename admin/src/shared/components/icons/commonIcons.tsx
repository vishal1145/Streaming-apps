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

export function ChevronUpIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="m6 15 6-6 6 6" />
    </SvgIcon>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="m6 9 6 6 6-6" />
    </SvgIcon>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M12 5v14M5 12h14" />
    </SvgIcon>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </SvgIcon>
  );
}

export function UploadIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
    </SvgIcon>
  );
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
    </SvgIcon>
  );
}

export function RetryIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
    </SvgIcon>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className} isFilled>
      <path d="M8 5v14l11-7z" />
    </SvgIcon>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M8 5v14M16 5v14" />
    </SvgIcon>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </SvgIcon>
  );
}

export function GridIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
    </SvgIcon>
  );
}

export function LinesIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </SvgIcon>
  );
}
