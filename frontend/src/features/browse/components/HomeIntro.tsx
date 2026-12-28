"use client";

import { useSession } from "@/core/auth";
import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { Skeleton } from "@/shared/components/ui/Skeleton";
import { HOME_INTRO_BY_STATUS } from "../lib/homeIntroTexts";

export function HomeIntro() {
  const { status, viewer } = useSession();

  if (status === "checking") return <Skeleton className="h-64 w-full max-w-3xl" />;

  const intro = HOME_INTRO_BY_STATUS[status];

  return (
    <section className="flex flex-col items-start gap-5">
      <h1 className="font-display text-5xl uppercase sm:text-7xl">
        {viewer ? `${intro.heading}, ${viewer.displayName}` : intro.heading}
      </h1>
      <p className="max-w-lg text-soft">{intro.explanation}</p>
      <ButtonLink href={intro.address} tone={intro.tone} size="lg">
        {intro.action}
      </ButtonLink>
    </section>
  );
}
