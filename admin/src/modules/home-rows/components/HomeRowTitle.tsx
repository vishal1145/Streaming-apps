import { categoryText, KIND_LABEL } from "@/entities/title";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/shared/components/icons/commonIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { classNames } from "@/shared/lib/classNames";
import type { HomeRowTitleProps } from "../types/props";

const _OVERLAY_BUTTON_CLASS = "size-8 bg-black/70 text-white hover:bg-black hover:text-white";

export function HomeRowTitle({ title, isFeatured, onMove, onRemove }: HomeRowTitleProps) {
  return (
    <li className={classNames("group/title relative shrink-0", isFeatured ? "w-[min(32.5rem,80vw)]" : "w-40 sm:w-50")}>
      <Thumbnail imageUrl={title.backdropUrl} size="full" />
      <span className="absolute inset-x-1.5 top-1.5 flex gap-1 opacity-0 transition-opacity group-focus-within/title:opacity-100 group-hover/title:opacity-100">
        <IconButton label={`Move ${title.name} earlier`} className={_OVERLAY_BUTTON_CLASS} onClick={() => onMove(-1)}>
          <ChevronLeftIcon className="size-4" />
        </IconButton>
        <IconButton label={`Move ${title.name} later`} className={_OVERLAY_BUTTON_CLASS} onClick={() => onMove(1)}>
          <ChevronRightIcon className="size-4" />
        </IconButton>
        <IconButton
          label={`Take ${title.name} off this row`}
          className={`${_OVERLAY_BUTTON_CLASS} ml-auto`}
          onClick={onRemove}
        >
          <CloseIcon className="size-4" />
        </IconButton>
      </span>
      <b className="mt-2 block truncate">{title.name}</b>
      <span className="block truncate text-sm text-soft">
        {KIND_LABEL[title.kind]} · {categoryText(title)}
      </span>
    </li>
  );
}
