import { SearchIcon } from "@/shared/components/icons/commonIcons";
import { classNames } from "@/shared/lib/classNames";
import type { SearchFieldProps } from "@/shared/types";

export function SearchField({ label, value, onValueChange, placeholder, className }: SearchFieldProps) {
  return (
    <label className={classNames("relative block", className)}>
      <span className="sr-only">{label}</span>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-soft" />
      <input
        type="search"
        value={value}
        placeholder={placeholder ?? label}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-10 w-full rounded-full bg-tile pr-4 pl-10 text-sm text-strong placeholder:text-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
    </label>
  );
}
