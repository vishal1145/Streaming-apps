import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { ThumbnailText } from "@/shared/components/ui/ThumbnailText";
import { categoryText, KIND_LABEL } from "../lib/titleTexts";
import { useTitles } from "../queries/useTitles";
import type { TitlePickerProps } from "../types/props";

export function TitlePicker({ isOpen, heading, hiddenIds, onPick, onClose }: TitlePickerProps) {
  const titlesQuery = useTitles();

  return (
    <Dialog isOpen={isOpen} title={heading} onClose={onClose}>
      <QueryStateView query={titlesQuery}>
        {(titles) => {
          const choices = titles.filter((title) => title.status === "PUBLISHED" && !hiddenIds.includes(title.id));
          if (choices.length === 0) return <p>Every live title is already in this row.</p>;
          return (
            <ul className="max-h-96 overflow-y-auto">
              {choices.map((title) => (
                <li key={title.id}>
                  <button
                    type="button"
                    onClick={() => onPick(title.id)}
                    className="w-full cursor-pointer rounded-lg p-1.5 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <ThumbnailText
                      imageUrl={title.backdropUrl}
                      heading={title.name}
                      note={`${KIND_LABEL[title.kind]} · ${categoryText(title)}`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          );
        }}
      </QueryStateView>
    </Dialog>
  );
}
