import { SelectField } from "@/shared/components/form/SelectField";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { TextField } from "@/shared/components/ui/TextField";
import { TITLE_MODE_OPTIONS } from "../lib/uploadOptions";
import type { UploadTargetFieldsProps } from "../types/props";
import { NewTitleFields } from "./NewTitleFields";

export function UploadTargetFields({
  titles,
  categories,
  titleMode,
  draft,
  isTrailer,
  episodeText,
  state,
  onTitleModeChange,
  onTitleSelect,
  onDraftChange,
  onTrailerChange,
  onEpisodeChange,
}: UploadTargetFieldsProps) {
  const { activeTitle, isNewTitle, isSeries, isEpisode, yearError, episodeError } = state;

  return (
    <>
      {titles.length > 0 ? (
        <ChipGroup label="Title" selected={titleMode} onSelect={onTitleModeChange} options={TITLE_MODE_OPTIONS} />
      ) : null}

      {isNewTitle ? (
        <NewTitleFields draft={draft} categories={categories} yearError={yearError} onChange={onDraftChange} />
      ) : (
        <SelectField
          label="Existing title"
          value={activeTitle?.id ?? ""}
          onChange={(event) => onTitleSelect(event.target.value)}
          options={titles.map(({ id, name }) => ({ value: id, label: name }))}
        />
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className={isEpisode ? "" : "sm:col-span-2"}>
          <ChipGroup
            label="Which part"
            selected={isTrailer ? "trailer" : "main"}
            onSelect={(part) => onTrailerChange(part === "trailer")}
            options={[
              { value: "main", label: isSeries ? "Episode" : "The whole film" },
              { value: "trailer", label: "Trailer" },
            ]}
          />
        </div>
        {isEpisode ? (
          <TextField
            label="Episode number"
            inputMode="numeric"
            placeholder="e.g. 1"
            value={episodeText}
            error={episodeError}
            onChange={(event) => onEpisodeChange(event.target.value)}
          />
        ) : null}
      </div>
    </>
  );
}
