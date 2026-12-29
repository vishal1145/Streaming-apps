import type { IconProps } from "@/shared/types";
import { GlyphIcon } from "./GlyphIcon";

export function TodayIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM2.7 6.3 19.5 2.3l.8 3.2L3.5 9.5z"
    />
  );
}

export function TitlesIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M5.5 7h9A2.500 2.500 0 0 1 17 9.500v9a2.500 2.500 0 0 1-2.500 2.500h-9A2.500 2.500 0 0 1 3 18.500v-9A2.500 2.500 0 0 1 5.500 7zM7.500 3h11A2.500 2.500 0 0 1 21 5.500V17h-2V6a1 1 0 0 0-1-1H7.500z"
    />
  );
}

export function UploadsIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M12 2.500 18.500 9H14v7h-4V9H5.500zM5.500 18.500h13a1.500 1.500 0 0 1 0 3h-13a1.500 1.500 0 0 1 0-3z"
    />
  );
}

export function CategoriesIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M3 4.500A1.500 1.500 0 0 1 4.500 3H11l10 10-8 8L3 11zM7.500 6a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"
    />
  );
}

export function HomeRowsIcon({ className }: IconProps) {
  return <GlyphIcon className={className} path="M3 4h18v4.500H3zM3 10h12v4.500H3zM3 16h15v4.500H3z" />;
}

export function CommentsIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M4 3.500h16a2 2 0 0 1 2 2v9.500a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5.500a2 2 0 0 1 2-2z"
    />
  );
}

export function ViewersIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M9 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM1.500 20.500a7.500 7.500 0 0 1 15 0zM15.500 4.200a4 4 0 0 1 0 7.600 6 6 0 0 0 0-7.600zM18.500 20.500a9.400 9.400 0 0 0-2.400-6.300 6.500 6.500 0 0 1 6.400 6.300z"
    />
  );
}

export function ReportsIcon({ className }: IconProps) {
  return <GlyphIcon className={className} path="M3 12h4.600v9H3zM9.700 3h4.600v18H9.700zM16.400 8H21v13h-4.600z" />;
}

export function JobsIcon({ className }: IconProps) {
  return <GlyphIcon className={className} path="M13.500 2 4 13.500h6.500L9 22l10.500-12.500H13z" />;
}

export function AuditLogIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v4.600l3.300 1.900-1 1.700-4.300-2.500z"
    />
  );
}

export function AdminsIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M8 6a6 6 0 0 1 5.650 4H22v4h-2v3h-3.500v-3h-2.850A6 6 0 1 1 8 6zm-1 4.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z"
    />
  );
}

export function SettingsIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M3 6h8v2H3zM19 6h2v2h-2zM15 3.800a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400zM3 16h2v2H3zM13 16h8v2h-8zM9 13.800a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400z"
    />
  );
}

export function MoreIcon({ className }: IconProps) {
  return (
    <GlyphIcon
      className={className}
      path="M5 9.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM12 9.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM19 9.800a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z"
    />
  );
}
