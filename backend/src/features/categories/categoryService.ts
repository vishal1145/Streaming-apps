import { invalidInput } from "@/core/error-handling";
import { recordChange } from "@/features/audit-log";
import { slugify } from "@/shared/lib";
import * as categoryRepository from "./categoryRepository";
import type { CategoryList } from "./types/category";

export async function listCategories() {
  const categories = await categoryRepository.findCategories();
  return categories.map(({ id, name, _count }) => ({ id, name, titleCount: _count.titles }));
}

export async function saveCategories(wanted: CategoryList, actorId: string): Promise<void> {
  const names = new Set(wanted.map((category) => category.name.toLowerCase()));
  if (names.size !== wanted.length) throw invalidInput("Two categories have the same name.");

  const current = await listCategories();
  const stillUsed = current.find(
    (category) => category.titleCount > 0 && !wanted.some((kept) => kept.id === category.id),
  );
  if (stillUsed) throw invalidInput(`Move the titles out of ${stillUsed.name} before deleting it.`);

  await categoryRepository.replaceCategories(
    wanted.map((category, position) => ({ ...category, position, slug: slugify(category.name) || category.id })),
  );
  await recordChange({ actorId, action: "changed", subjectKind: "category", summary: "the categories" });
}
