import { useState } from "react";
import type { ChangeEvent } from "react";
import { SelectField } from "@/shared/components/form/SelectField";
import { notify } from "@/shared/lib/notify";
import { SUBTITLE_LANGUAGES } from "../lib/titleOptions";
import { useVideoActions } from "../queries/useTitleVideos";
import type { VideoProps } from "../types/props";

export function AddSubtitle({ video }: VideoProps) {
  const { addSubtitle } = useVideoActions();
  const [language, setLanguage] = useState("en");
  const label = SUBTITLE_LANGUAGES.find((choice) => choice.value === language)?.label ?? language;

  function addFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file === undefined) return;
    addSubtitle.mutate(
      { videoId: video.id, language, label, file },
      { onSuccess: () => notify.success(`${label} subtitles added`) },
    );
  }

  return (
    <div className="mt-3 flex items-end gap-3 border-t border-line pt-4">
      <SelectField
        label="Language"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        options={SUBTITLE_LANGUAGES}
      />
      <label className="inline-flex h-11 cursor-pointer items-center rounded-full bg-tile px-5 text-sm font-bold focus-within:outline-2 focus-within:outline-accent hover:bg-raised">
        {addSubtitle.isPending ? "One moment…" : "Add a .vtt or .srt file"}
        <input type="file" accept=".vtt,.srt" onChange={addFile} className="sr-only" />
      </label>
    </div>
  );
}
