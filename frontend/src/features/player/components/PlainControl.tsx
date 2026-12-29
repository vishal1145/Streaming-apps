import { IconButton } from "@/shared/components/ui/IconButton";
import { classNames } from "@/shared/lib/classNames";
import type { IconButtonProps } from "@/shared/types";

export function PlainControl({ className, ...rest }: IconButtonProps) {
  return (
    <IconButton
      className={classNames("bg-transparent text-soft hover:text-strong aria-pressed:text-accent", className)}
      {...rest}
    />
  );
}
