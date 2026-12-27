import { useState } from "react";

export function usePaging<Row>(rows: readonly Row[], pageSize: number) {
  const [requestedPage, setRequestedPage] = useState(0);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const page = Math.min(requestedPage, pageCount - 1);
  const pageRows = rows.slice(page * pageSize, (page + 1) * pageSize);

  function goToPage(nextPage: number) {
    setRequestedPage(Math.min(Math.max(nextPage, 0), pageCount - 1));
  }

  return { page, pageCount, pageRows, goToPage };
}
