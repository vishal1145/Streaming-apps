import { useEffect, useState } from "react";
import { readStored, writeStored } from "@/core/storage/browserStorage";

const _PIN_KEY = "kissa-admin:rail-pinned";
const _PINNED = "1";
const _UNPINNED = "0";

function _wasPinned(): boolean {
  return readStored(_PIN_KEY) === _PINNED;
}

export function useRail() {
  const [isPinned, setIsPinned] = useState(_wasPinned);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    writeStored(_PIN_KEY, isPinned ? _PINNED : _UNPINNED);
  }, [isPinned]);

  function togglePin() {
    setIsPinned((current) => !current);
    setIsHovered(false);
  }

  return {
    isPinned,
    isOpen: isPinned || isHovered,
    isMobileOpen,
    togglePin,
    setIsHovered,
    setIsMobileOpen,
  };
}
