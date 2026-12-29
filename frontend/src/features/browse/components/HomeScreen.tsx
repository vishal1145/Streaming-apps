"use client";

import { useSession } from "@/core/auth";
import { useFilms } from "@/features/catalog";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { ViewerHome } from "./ViewerHome";
import { VisitorHome } from "./VisitorHome";

export function HomeScreen() {
  const { status } = useSession();
  const filmsQuery = useFilms();

  return (
    <QueryStateView query={filmsQuery}>
      {(films) => (status === "signedIn" ? <ViewerHome films={films} /> : <VisitorHome films={films} />)}
    </QueryStateView>
  );
}
