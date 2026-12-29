import type { ComponentType } from "react";
import type { IconProps } from "@/core/navigation";

export type JumpTarget = Readonly<{
  name: string;
  note: string;
  path: string;
  imageUrl?: string;
  icon?: ComponentType<IconProps>;
}>;
