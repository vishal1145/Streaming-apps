import type { IconProps } from "@/shared/types";
import { SvgIcon } from "./SvgIcon";

export function HomeIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className} isFilled>
      <path d="M12 3 2.5 11H5v9.5h5.5V15h3v5.5H19V11h2.5z" />
    </SvgIcon>
  );
}

export function MyListIcon({ className }: IconProps) {
  return (
    <SvgIcon className={className} isFilled>
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z" />
    </SvgIcon>
  );
}
