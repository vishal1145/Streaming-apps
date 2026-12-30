"use client";

import { useBrowserFullScreen } from "../hooks/useBrowserFullScreen";
import { usePlayer } from "../store/usePlayer";
import { BigScreenView } from "./BigScreenView";

export function BigScreen() {
  const film = usePlayer((player) => player.film);
  const isBigScreen = usePlayer((player) => player.isBigScreen);
  useBrowserFullScreen();

  return film !== null && isBigScreen ? <BigScreenView film={film} /> : null;
}
