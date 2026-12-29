import { useState } from "react";
import { useTitles } from "@/entities/title";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PlusIcon } from "@/shared/components/icons/commonIcons";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Button } from "@/shared/components/ui/Button";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { NewTitleDialog } from "../components/NewTitleDialog";
import { TitleFilters } from "../components/TitleFilters";
import { TitleTable } from "../components/TitleTable";
import { TitleWall } from "../components/TitleWall";
import { ViewSwitch } from "../components/ViewSwitch";
import { useTitleFilters } from "../hooks/useTitleFilters";
import type { TitleView } from "../types/editor";

export function TitlesPage() {
  const titlesQuery = useTitles();
  const filters = useTitleFilters();
  const newTitle = useDisclosure();
  const [view, setView] = useState<TitleView>("wall");

  return (
    <PageColumns>
      <PageHeader
        title="Titles"
        description="Every film, series and short on Kissa. Open one to change what viewers see."
        actions={
          <Button type="button" tone="solid" onClick={newTitle.open}>
            <PlusIcon className="size-4.5" />
            New title
          </Button>
        }
      />
      <QueryStateView query={titlesQuery}>
        {(titles) => {
          const matching = titles.filter(filters.matches);
          return (
            <>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <TitleFilters filters={filters} titles={titles} />
                <ViewSwitch view={view} onChange={setView} />
              </div>
              {matching.length === 0 ? <p className="py-14 text-lg text-soft">No titles match these filters.</p> : null}
              {matching.length > 0 && view === "wall" ? <TitleWall titles={matching} /> : null}
              {matching.length > 0 && view === "list" ? <TitleTable titles={matching} /> : null}
            </>
          );
        }}
      </QueryStateView>
      <NewTitleDialog isOpen={newTitle.isOpen} onClose={newTitle.close} />
    </PageColumns>
  );
}
