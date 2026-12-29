import { PauseIcon, PlayIcon } from "@/shared/components/icons/commonIcons";
import { IconButton } from "@/shared/components/ui/IconButton";
import { useUploadActions } from "../mutations/useUploadActions";
import type { UploadProps } from "../types/props";

export function PauseUploadButton({ upload }: UploadProps) {
  const { pause } = useUploadActions();
  if (upload.step !== 0) return null;

  return (
    <IconButton
      label={upload.isPaused ? "Resume upload" : "Pause upload"}
      className="size-8"
      onClick={() => pause.mutate(upload)}
    >
      {upload.isPaused ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
    </IconButton>
  );
}
