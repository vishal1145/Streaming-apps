import { useState } from "react";
import { useCategories } from "@/entities/category";
import { useTitleActions, useTitles } from "@/entities/title";
import { useUploadActions } from "@/entities/upload";
import { Dialog } from "@/shared/components/overlay/Dialog";
import { Button } from "@/shared/components/ui/Button";
import { buildTitleChange, createInitialDraft, readUploadState, readVideoKind } from "../lib/uploadOptions";
import type { NewTitleDraft, TitleMode, UploadDialogProps } from "../types/props";
import { DropZone } from "./DropZone";
import { UploadTargetFields } from "./UploadTargetFields";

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

  const state = readUploadState({
    titles,
    titleMode,
    selectedTitleId,
    draft,
    isTrailer,
    episodeText,
    fileCount: files.length,
  });
  const isBusy = createTitle.isPending || updateTitle.isPending || start.isPending;

  function patchDraft(patch: Partial<NewTitleDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  async function resolveTitleId(): Promise<string | undefined> {
    if (!state.isNewTitle) return state.activeTitle?.id;
    const titleId = createdTitleId ?? (await createTitle.mutateAsync({ name: draft.name.trim(), kind: draft.kind })).id;
    setCreatedTitleId(titleId);
    await updateTitle.mutateAsync({ titleId, change: buildTitleChange(draft, categories) });
    return titleId;
  }

  async function startUploading() {
    if (!state.canSubmit) return;
    try {
      const targetTitleId = await resolveTitleId();
      if (targetTitleId === undefined) return;
      await start.mutateAsync({
        titleId: targetTitleId,
        videoKind: readVideoKind(isTrailer, state.isSeries),
        ...(state.isEpisode && state.episodeNumber !== undefined && { episodeNumber: state.episodeNumber }),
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
            disabled={!state.canSubmit}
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
        {state.takesOnlyOne ? <p className="text-bad">Choose one file at a time for this.</p> : null}
        <UploadTargetFields
          titles={titles}
          categories={categories}
          titleMode={titleMode}
          draft={draft}
          isTrailer={isTrailer}
          episodeText={episodeText}
          state={state}
          onTitleModeChange={setTitleMode}
          onTitleSelect={setSelectedTitleId}
          onDraftChange={patchDraft}
          onTrailerChange={setIsTrailer}
          onEpisodeChange={setEpisodeText}
        />
      </div>
    </Dialog>
  );
}
