"use client";

import { useRouter } from "next/navigation";
import { useSession } from "@/core/auth";
import { CheckIcon, PlusIcon } from "@/shared/components/icons/commonIcons";
import { Button } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { notify } from "@/shared/lib/notify";
import { useChangeSaved } from "../mutations/useChangeSaved";
import { useSavedFilms } from "../queries/useSavedFilms";
import type { SaveButtonProps } from "../types/library";

export function SaveButton({ film, isLabelShown = false }: SaveButtonProps) {
  const router = useRouter();
  const { status } = useSession();
  const { mutate: changeSaved, isPending } = useChangeSaved();
  const isSaved = useSavedFilms().some((saved) => saved.id === film.id);
  const icon = isSaved ? <CheckIcon /> : <PlusIcon />;

  function toggleSaved() {
    if (status !== "signedIn") {
      router.push(APP_ROUTES.signIn);
      return;
    }
    changeSaved(
      { titleId: film.id, isSaved: !isSaved },
      { onSuccess: () => notify(isSaved ? `${film.name} taken off your list` : `${film.name} added to your list`) },
    );
  }

  if (isLabelShown) {
    return (
      <Button type="button" tone={isSaved ? "accent" : "solid"} disabled={isPending} onClick={toggleSaved}>
        {icon}
        {isSaved ? "In my list" : "My list"}
      </Button>
    );
  }

  return (
    <IconButton
      label={isSaved ? "Remove from my list" : "Add to my list"}
      aria-pressed={isSaved}
      disabled={isPending}
      onClick={toggleSaved}
      className={isSaved ? "bg-transparent text-accent" : "bg-transparent text-soft"}
    >
      {icon}
    </IconButton>
  );
}
