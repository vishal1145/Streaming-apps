import type { TitleVideosProps } from "../types/props";
import { SceneEditor } from "./SceneEditor";

export function ScenesTab({ videos }: TitleVideosProps) {
  const mainVideos = videos.filter((video) => video.kind !== "TRAILER" && video.durationSeconds > 0);

  if (mainVideos.length === 0) {
    return <p className="text-lg text-soft">Scenes are added once the video is uploaded.</p>;
  }

  return (
    <div className="flex flex-col gap-9">
      <p className="text-soft">Markers a viewer can jump to from the player.</p>
      {mainVideos.map((video) => (
        <SceneEditor key={video.id} video={video} />
      ))}
    </div>
  );
}
