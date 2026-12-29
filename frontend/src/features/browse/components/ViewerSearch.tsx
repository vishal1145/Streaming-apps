"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { SearchField } from "@/shared/components/form/SearchField";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { SEARCH_LABEL } from "../lib/searchLabel";

export function ViewerSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const [searchText, setSearchText] = useState("");
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (pathname !== APP_ROUTES.search) setSearchText("");
  }

  function searchAsTyped(typed: string) {
    setSearchText(typed);
    if (typed.trim().length === 0) router.push(APP_ROUTES.home);
    else if (pathname === APP_ROUTES.search) router.replace(APP_ROUTES.searchFor(typed));
    else router.push(APP_ROUTES.searchFor(typed));
  }

  return <SearchField label={SEARCH_LABEL} value={searchText} onValueChange={searchAsTyped} />;
}
