import { resolve, sep } from "node:path";
import { invalidInput } from "@/core/error-handling";

export function resolveInside(rootFolder: string, ...pathParts: string[]): string {
  const root = resolve(rootFolder);
  const target = resolve(root, ...pathParts);
  const staysInside = target === root || target.startsWith(`${root}${sep}`);
  if (!staysInside) throw invalidInput("That file path is not allowed.");
  return target;
}
