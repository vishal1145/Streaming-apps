import type { ClassValue } from "@/shared/types";

export function classNames(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
