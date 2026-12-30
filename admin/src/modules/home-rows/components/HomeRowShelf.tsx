import type { Title } from "@/entities/title";
import { Switch } from "@/shared/components/form/Switch";
import { PlusIcon } from "@/shared/components/icons/commonIcons";
import { MoveButtons } from "@/shared/components/ui/MoveButtons";
import { classNames } from "@/shared/lib/classNames";
import { countText } from "@/shared/lib/countText";
import { moveItem } from "@/shared/lib/moveItem";
import type { HomeRowProps } from "../types/props";
import { HomeRowTitle } from "./HomeRowTitle";

export function HomeRowShelf({ row, titles, onMove, onChange, onAddTitle }: HomeRowProps) {
  const rowTitles = row.titleIds
    .map((titleId) => titles.find((title) => title.id === titleId))
    .filter((title): title is Title => title !== undefined);

  return (
    <section aria-label={row.name} className="mt-8">
      <div className="mb-3 flex items-center gap-2.5">
        <MoveButtons name={row.name} onMove={onMove} />
        <h2 className="text-xl font-extrabold">{row.name}</h2>
        <span className="mr-auto text-soft">
          {row.isVisible ? countText(rowTitles.length, "title") : "Hidden from viewers"}
        </span>
        <Switch
          label={`Show ${row.name}`}
          isLabelHidden
          isOn={row.isVisible}
          onToggle={(isVisible) => onChange({ ...row, isVisible })}
        />
      </div>
      <ol className={classNames("slim-scroll flex gap-4 overflow-x-auto pb-3", !row.isVisible && "opacity-40")}>
        {rowTitles.map((title, position) => (
          <HomeRowTitle
            key={title.id}
            title={title}
            isFeatured={row.kind === "FEATURED"}
            onMove={(step) => onChange({ ...row, titleIds: moveItem(row.titleIds, position, step) })}
            onRemove={() => onChange({ ...row, titleIds: row.titleIds.filter((titleId) => titleId !== title.id) })}
          />
        ))}
        <li>
          <button
            type="button"
            onClick={onAddTitle}
            className="grid aspect-video w-40 cursor-pointer place-content-center justify-items-center gap-1.5 rounded-xl border-[1.5px] border-dashed border-line font-bold text-soft hover:border-soft hover:bg-tile hover:text-strong focus-visible:outline-2 focus-visible:outline-accent sm:w-50"
          >
            <PlusIcon />
            Add a title
          </button>
        </li>
      </ol>
    </section>
  );
}
