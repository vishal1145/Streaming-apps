import { classNames } from "@/shared/lib/classNames";
import type { PageColumnsProps } from "@/shared/types";

export function PageColumns({ side, sideLabel, children }: PageColumnsProps) {
  return (
    <div
      className={classNames(
        "h-full overflow-y-auto rounded-2xl xl:grid xl:gap-2 xl:overflow-hidden",
        side ? "xl:grid-cols-[minmax(0,1fr)_340px]" : "xl:grid-cols-1",
      )}
    >
      <main className="stage-glow slim-scroll min-h-full rounded-2xl px-4 pt-6 pb-10 sm:px-8 xl:min-h-0 xl:overflow-y-auto">
        {children}
      </main>
      {side ? (
        <aside
          aria-label={sideLabel}
          className="slim-scroll mt-2 rounded-2xl bg-panel px-4 pt-6 pb-8 xl:mt-0 xl:min-h-0 xl:overflow-y-auto"
        >
          {side}
        </aside>
      ) : null}
    </div>
  );
}
