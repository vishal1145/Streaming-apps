import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { TrashIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { TextField } from "@/shared/components/ui/TextField";
import { formatClock } from "@/shared/lib/formatters";
import { useVideoActions } from "../queries/useTitleVideos";
import { SCENE_SCHEMA } from "../schemas/titleSchemas";
import type { SceneForm, SceneInput } from "../types/scene";
import type { SceneList } from "../types/editor";
import type { VideoProps } from "../types/props";

export function SceneEditor({ video }: VideoProps) {
  const { changeScenes } = useVideoActions();
  const { register, handleSubmit, setError, reset, formState } = useForm<SceneInput, unknown, SceneForm>({
    resolver: zodResolver(SCENE_SCHEMA),
    defaultValues: { name: "", startsAt: "" },
  });
  const { errors } = formState;

  function saveScenes(scenes: SceneList) {
    changeScenes.mutate({
      videoId: video.id,
      scenes: scenes.map(({ name, startsAtSeconds }) => ({ name, startsAtSeconds })),
    });
  }

  function addScene({ name, startsAt }: SceneForm) {
    if (startsAt >= video.durationSeconds) {
      setError("startsAt", { message: `The video ends at ${formatClock(video.durationSeconds)}.` });
      return;
    }
    saveScenes([...video.scenes, { name, startsAtSeconds: startsAt }]);
    reset();
  }

  return (
    <section aria-label={`Scenes of ${video.name}`} className="max-w-2xl">
      <h2 className="mb-3 text-xl font-extrabold tracking-tight">{video.name}</h2>
      <ol>
        {video.scenes.map((scene) => (
          <li
            key={scene.id}
            className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-line p-2"
          >
            <span className="font-mono text-sm text-soft">{formatClock(scene.startsAtSeconds)}</span>
            <b>{scene.name}</b>
            <IconButton
              label={`Remove ${scene.name}`}
              className="size-8 bg-transparent"
              onClick={() => saveScenes(video.scenes.filter((known) => known.id !== scene.id))}
            >
              <TrashIcon className="size-4" />
            </IconButton>
          </li>
        ))}
      </ol>
      <form
        noValidate
        onSubmit={(event) => void handleSubmit(addScene)(event)}
        className="mt-3 grid items-start gap-3 border-t border-line pt-4 sm:grid-cols-[minmax(0,1fr)_8rem_auto]"
      >
        <TextField label="Scene" error={errors.name?.message} {...register("name")} />
        <TextField label="Starts at" placeholder="1:24:00" error={errors.startsAt?.message} {...register("startsAt")} />
        <Button type="submit" tone="neutral" isBusy={changeScenes.isPending} className="sm:mt-7.5">
          Add scene
        </Button>
      </form>
    </section>
  );
}
