import { useState } from "react";
import { TitlePicker, useTitles } from "@/entities/title";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { moveItem } from "@/shared/lib/moveItem";
import { HomeRowShelf } from "../components/HomeRowShelf";
import { useHomeRows, useSaveHomeRows } from "../queries/useHomeRows";
import type { HomeRow } from "../types/homeRow";

export function HomeRowsPage() {
  const homeRowsQuery = useHomeRows();
  const { data: titles = [] } = useTitles();
  const { mutate: saveHomeRows } = useSaveHomeRows();
  const [addingToId, setAddingToId] = useState<string | null>(null);

  return (
    <PageColumns>
      <PageHeader
        title="Home rows"
        description="This is the viewer home page, top to bottom. Reorder the rows, switch one off, or change the titles on it."
      />
      <QueryStateView query={homeRowsQuery}>
        {(homeRows) => {
          const addingTo = homeRows.find((row) => row.id === addingToId);

          function replaceRow(changed: HomeRow) {
            saveHomeRows(homeRows.map((row) => (row.id === changed.id ? changed : row)));
          }

          function addTitle(row: HomeRow, titleId: string) {
            replaceRow({ ...row, titleIds: [...row.titleIds, titleId] });
            setAddingToId(null);
          }

          return (
            <>
              {homeRows.map((row, position) => (
                <HomeRowShelf
                  key={row.id}
                  row={row}
                  titles={titles}
                  onMove={(step) => saveHomeRows(moveItem(homeRows, position, step))}
                  onChange={replaceRow}
                  onAddTitle={() => setAddingToId(row.id)}
                />
              ))}
              {addingTo ? (
                <TitlePicker
                  isOpen
                  heading={`Add to ${addingTo.name}`}
                  hiddenIds={addingTo.titleIds}
                  onPick={(titleId) => addTitle(addingTo, titleId)}
                  onClose={() => setAddingToId(null)}
                />
              ) : null}
            </>
          );
        }}
      </QueryStateView>
    </PageColumns>
  );
}
