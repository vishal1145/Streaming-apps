"use client";

import { FilmPoster } from "@/features/catalog";
import type { FilmProps } from "@/features/catalog";
import { Button } from "@/shared/components/ui/Button";
import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { usePlayer } from "../store/usePlayer";
import { useTitleGate } from "../store/useTitleGate";

export function GateCard({ film }: FilmProps) {
  const start = usePlayer((player) => player.start);
  const closeGate = useTitleGate((gate) => gate.close);
  const signInAddress = `${APP_ROUTES.signIn}?next=${encodeURIComponent(APP_ROUTES.watch(film.id))}`;

  function watchTrailer() {
    closeGate();
    start(film, { isTrailer: true });
  }

  return (
    <div
      style={{
        backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${film.tint} 78%, #101010), color-mix(in srgb, ${film.tint} 46%, #0c0c0c))`,
      }}
      className="grid w-[min(50rem,100%)] items-center gap-6 rounded-2xl p-6 text-center text-white sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] sm:gap-12 sm:p-14"
    >
      <div className="mx-auto w-[min(12rem,60%)] sm:w-full">
        <FilmPoster film={film} sizes="300px" />
      </div>
      <div className="flex flex-col items-center gap-3.5">
        <h2 className="mb-2 text-2xl/tight font-extrabold tracking-tight text-balance sm:text-3xl/tight">
          Start watching with a free Kissa account
        </h2>
        <ButtonLink href={signInAddress} tone="accent" size="lg">
          Sign up free
        </ButtonLink>
        <Button
          type="button"
          tone="outline"
          size="lg"
          className="border-white/70 text-white hover:border-white"
          onClick={watchTrailer}
        >
          Watch the trailer
        </Button>
        <p className="text-sm text-white/75">{film.hook}</p>
      </div>
    </div>
  );
}
