import { useState } from "react";
import { useCategories } from "@/entities/category";
import { useTitleActions, useTitles } from "@/entities/title";
import { useUploadActions } from "@/entities/upload";
import { SelectField } from "@/shared/components/form/SelectField";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { TextField } from "@/shared/components/ui/TextField";
import {
  buildTitleChange,
  createInitialDraft,
  episodeValidationError,
  parsePositiveInt,
  readVideoKind,
  TITLE_MODE_OPTIONS,
  yearValidationError,
} from "../lib/uploadOptions";
import type { NewTitleDraft, TitleMode, UploadDialogProps } from "../types/props";
import { DropZone } from "./DropZone";
import { NewTitleFields } from "./NewTitleFields";

export function UploadDialog({ initialFiles, firstTitleId, onClose }: UploadDialogProps) {
  const { data: titles = [] } = useTitles();
  const { data: categories = [] } = useCategories();
  const { create: createTitle, update: updateTitle } = useTitleActions();
  const { start } = useUploadActions();

  const [files, setFiles] = useState<readonly File[]>(initialFiles);
  const [titleMode, setTitleMode] = useState<TitleMode>(firstTitleId ? "existing" : "new");
  const [selectedTitleId, setSelectedTitleId] = useState(firstTitleId ?? "");
  const [createdTitleId, setCreatedTitleId] = useState<string | null>(null);
  const [draft, setDraft] = useState<NewTitleDraft>(createInitialDraft);
  const [isTrailer, setIsTrailer] = useState(false);
  const [episodeText, setEpisodeText] = useState("");

  const activeTitle = titles.find((candidate) => candidate.id === selectedTitleId) ?? titles[0];
  const isNewTitle = titleMode === "new" || titles.length === 0;
  const effectiveKind = isNewTitle ? draft.kind : (activeTitle?.kind ?? "FILM");
  const isSeries = effectiveKind === "SERIES";
  const isEpisode = isSeries && !isTrailer;
  const takesOnlyOne = files.length > 1 && !isEpisode;

  const yearError = yearValidationError(isNewTitle, draft.releaseYearText);
  const episodeNumber = parsePositiveInt(episodeText);
  const episodeError = episodeValidationError(isEpisode, episodeText);

  const isBusy = createTitle.isPending || updateTitle.isPending || start.isPending;
  const hasTitleTarget = isNewTitle ? draft.name.trim().length > 0 : activeTitle !== undefined;
  const canSubmit =
    files.length > 0 && hasTitleTarget && !takesOnlyOne && yearError === undefined && episodeError === undefined;

  function patchDraft(patch: Partial<NewTitleDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  async function resolveTitleId(): Promise<string | undefined> {
    if (!isNewTitle) return activeTitle?.id;
    const titleId = createdTitleId ?? (await createTitle.mutateAsync({ name: draft.name.trim(), kind: draft.kind })).id;
    setCreatedTitleId(titleId);
    await updateTitle.mutateAsync({ titleId, change: buildTitleChange(draft, categories) });
    return titleId;
  }

  async function startUploading() {
    if (!canSubmit) return;
    try {
      const targetTitleId = await resolveTitleId();
      if (targetTitleId === undefined) return;
      await start.mutateAsync({
        titleId: targetTitleId,
        videoKind: readVideoKind(isTrailer, isSeries),
        ...(isEpisode && episodeNumber !== undefined && { episodeNumber }),
        files,
      });
      onClose();
    } catch {
      return;
    }
  }

  return (
    <Dialog
      isOpen
      title="Upload video"
      onClose={onClose}
      footer={
        <>
          <Button type="button" tone="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            tone="solid"
            isBusy={isBusy}
            disabled={!canSubmit}
            onClick={() => void startUploading()}
          >
            Start uploading
          </Button>
        </>
      }
    >
      <div className="slim-scroll flex max-h-[68vh] flex-col gap-4 overflow-y-auto pr-1">
        <DropZone isCompact onFiles={setFiles} />
        {files.length > 0 ? (
          <p className="font-semibold text-strong">{files.map((file) => file.name).join(", ")}</p>
        ) : null}
        {takesOnlyOne ? <p className="text-bad">Choose one file at a time for this.</p> : null}

        {titles.length > 0 ? (
          <ChipGroup label="Title" selected={titleMode} onSelect={setTitleMode} options={TITLE_MODE_OPTIONS} />
        ) : null}

        {isNewTitle ? (
          <NewTitleFields draft={draft} categories={categories} yearError={yearError} onChange={patchDraft} />
        ) : (
          <SelectField
            label="Existing title"
            value={activeTitle?.id ?? ""}
            onChange={(event) => setSelectedTitleId(event.target.value)}
            options={titles.map(({ id, name }) => ({ value: id, label: name }))}
          />
        )}

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className={isEpisode ? "" : "sm:col-span-2"}>
            <ChipGroup
              label="Which part"
              selected={isTrailer ? "trailer" : "main"}
              onSelect={(part) => setIsTrailer(part === "trailer")}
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
              onChange={(event) => setEpisodeText(event.target.value)}
            />
          ) : null}
        </div>
      </div>
    </Dialog>
  );
}
