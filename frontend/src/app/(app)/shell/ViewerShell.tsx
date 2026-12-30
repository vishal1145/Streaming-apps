"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFilmTint } from "@/core/theme";
import { ViewerSearch } from "@/features/browse";
import {
  BigScreen,
  MiniScreen,
  NowWatchingPanel,
  PlayerBar,
  usePlaybackFlow,
  usePlayer,
  useResumeLastFilm,
} from "@/features/player";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { classNames } from "@/shared/lib/classNames";
import type { RootLayoutProps } from "../../types/props";
import { PhoneTabs } from "./PhoneTabs";
import { Rail } from "./Rail";
import { Stage } from "./Stage";
import { TopBar } from "./TopBar";

export function ViewerShell({ children }: RootLayoutProps) {
  const pathname = usePathname();
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const tint = usePlayer((player) => player.film?.themeColor ?? null);
  const isLightsOff = usePlayer((player) => player.isLightsOff);
  useResumeLastFilm();
  usePlaybackFlow();
  useFilmTint(tint);

  return (
    <div className={classNames("app-shell film-tinted", isLightsOff && "lights-off")}>
      <TopBar search={<ViewerSearch />} />
      <div
        className={classNames(
          "grid min-h-0 gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)]",
          isPanelOpen && "xl:grid-cols-[4.5rem_minmax(0,1fr)_21.25rem]",
        )}
      >
        <Rail />
        <Stage>{children}</Stage>
        {isPanelOpen ? (
          <aside
            aria-label="Now watching"
            className="stage-glow slim-scroll dimmable overflow-y-auto rounded-2xl p-4 max-xl:hidden"
          >
            <NowWatchingPanel
              isOnWatchPage={pathname.startsWith(APP_ROUTES.watch(""))}
              onHide={() => setIsPanelOpen(false)}
            />
          </aside>
        ) : null}
      </div>
      <PlayerBar isPanelOpen={isPanelOpen} onTogglePanel={() => setIsPanelOpen((wasOpen) => !wasOpen)} />
      <PhoneTabs />
      <MiniScreen />
      <BigScreen />
    </div>
  );
}
