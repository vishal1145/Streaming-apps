import { ChevronDownIcon, ChevronUpIcon } from "@/shared/components/icons/commonIcons";
import type { MoveButtonsProps } from "@/shared/types";
import { IconButton } from "./IconButton";

export function MoveButtons({ name, onMove }: MoveButtonsProps) {
  return (
    <>
      <IconButton label={`Move ${name} up`} className="size-8 bg-transparent" onClick={() => onMove(-1)}>
        <ChevronUpIcon className="size-4" />
      </IconButton>
      <IconButton label={`Move ${name} down`} className="size-8 bg-transparent" onClick={() => onMove(1)}>
        <ChevronDownIcon className="size-4" />
      </IconButton>
    </>
  );
}
