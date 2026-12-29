import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import type { JumpResultsProps, JumpTargetPictureProps } from "../types/props";

function _TargetPicture({ target }: JumpTargetPictureProps) {
  if (target.imageUrl !== undefined) return <Thumbnail imageUrl={target.imageUrl} />;
  return (
    <span className="grid h-9 w-16 shrink-0 place-items-center rounded-md bg-tile">
      {target.icon ? <target.icon className="size-4.5" /> : null}
    </span>
  );
}

export function JumpResults({ searchText, targets, onJump }: JumpResultsProps) {
  return (
    <div className="absolute inset-x-0 top-12.5 z-50 rounded-2xl bg-raised p-1.5 shadow-2xl">
      {targets.length === 0 ? <p className="p-3 text-soft">Nothing matches “{searchText.trim()}”.</p> : null}
      {targets.map((target) => (
        <button
          key={target.path}
          type="button"
          onClick={() => onJump(target.path)}
          className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-1.5 text-left hover:bg-tile focus-visible:outline-2 focus-visible:outline-accent"
        >
          <_TargetPicture target={target} />
          <span className="min-w-0">
            <b className="block truncate">{target.name}</b>
            <span className="block text-sm text-soft">{target.note}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
