import { Link } from "react-router";
import { Thumbnail } from "@/shared/components/ui/Thumbnail";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { formatBytes } from "@/shared/lib/formatters";
import { isMoving, overallPercent, progressText, uploadName } from "../lib/uploadSteps";
import { useUploads } from "../queries/useUploads";
import { PauseUploadButton } from "./PauseUploadButton";
import { StepLane } from "./StepLane";

const _LINK_CLASS =
  "inline-flex h-8.5 items-center rounded-full bg-tile px-4 text-sm font-bold hover:bg-raised focus-visible:outline-2 focus-visible:outline-accent";
const _BAR_CLASS =
  "relative grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-xl bg-panel px-2 md:h-18 md:bg-transparent lg:grid-cols-[1fr_minmax(0,38rem)_1fr]";

export function ConvertingBar() {
  const { data: uploads = [] } = useUploads();
  const moving = uploads.filter(isMoving);
  const current = moving[0];

  if (current === undefined) {
    return (
      <div className={_BAR_CLASS}>
        <p className="min-w-0">
          <b className="block truncate">Nothing is converting</b>
          <span className="block truncate text-sm text-soft">Add a file to start the line</span>
        </p>
        <Link to={APP_ROUTES.uploads} className={`${_LINK_CLASS} justify-self-end lg:col-start-3`}>
          Add files
        </Link>
      </div>
    );
  }

  const waitingCount = moving.length - 1;

  return (
    <div className={_BAR_CLASS}>
      <div className="flex min-w-0 items-center gap-3">
        <Thumbnail imageUrl={current.backdropUrl} />
        <p className="min-w-0">
          <b className="block truncate">{uploadName(current)}</b>
          <span className="block truncate text-sm text-soft">{progressText(current)}</span>
        </p>
      </div>
      <div className="hidden lg:block">
        <StepLane upload={current} />
        <p className="mt-1.5 text-right font-mono text-xs text-soft">
          {current.fileName} · {formatBytes(current.sizeBytes)}
        </p>
      </div>
      <div className="flex items-center justify-end gap-2">
        <span className="hidden text-sm whitespace-nowrap text-soft lg:inline">
          {waitingCount > 0 ? `${waitingCount} more on the line` : "Last on the line"}
        </span>
        <PauseUploadButton upload={current} />
        <Link to={APP_ROUTES.uploads} className={_LINK_CLASS}>
          Uploads
        </Link>
      </div>
      <span
        aria-hidden="true"
        style={{ width: `${overallPercent(current)}%` }}
        className="absolute bottom-0 left-0 h-0.5 bg-accent md:hidden"
      />
    </div>
  );
}
