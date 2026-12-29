"use client";

import { useState } from "react";
import { VisitorListPanel, VisitorSearch } from "@/features/browse";
import { BigScreen, MiniScreen, TitleGate, usePlaybackClock, usePlayer, VisitorPlayerBar } from "@/features/player";
import { ModalFrame } from "@/shared/components/overlay/ModalFrame";
import { classNames } from "@/shared/lib/classNames";
import type { RootLayoutProps } from "../../types/props";
import { PhoneTabs } from "./PhoneTabs";
import { SignUpBanner } from "./SignUpBanner";
import { Stage } from "./Stage";
import { TopBar } from "./TopBar";

export function VisitorShell({ children }: RootLayoutProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const isAnythingLoaded = usePlayer((player) => player.film !== null);
  const isLightsOff = usePlayer((player) => player.isLightsOff);
  usePlaybackClock();

  return (
    <div className={classNames("app-shell", isLightsOff && "lights-off")}>
      <TopBar search={<VisitorSearch />} />
      <div className="grid min-h-0 gap-2 lg:grid-cols-[18.75rem_minmax(0,1fr)]">
        <aside aria-label="My list" className="dimmable overflow-y-auto rounded-2xl bg-panel p-2 max-lg:hidden">
          <VisitorListPanel />
        </aside>
        <Stage>{children}</Stage>
      </div>
      {isAnythingLoaded ? <VisitorPlayerBar /> : <SignUpBanner />}
      <PhoneTabs onOpenList={() => setIsListOpen(true)} />
      <MiniScreen />
      <BigScreen />
      <TitleGate />
      <ModalFrame
        isOpen={isListOpen}
        onClose={() => setIsListOpen(false)}
        aria-label="My list"
        className="mx-auto mb-2 w-[calc(100vw-1rem)] rounded-2xl bg-panel"
      >
        <div className="p-2">
          <VisitorListPanel />
        </div>
      </ModalFrame>
    </div>
  );
}
