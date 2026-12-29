export function moveItem<Item>(items: readonly Item[], from: number, step: number): Item[] {
  const reordered = [...items];
  const target = from + step;
  const moved = reordered[from];
  if (moved === undefined || target < 0 || target >= reordered.length) return reordered;
  reordered.splice(from, 1);
  reordered.splice(target, 0, moved);
  return reordered;
}
