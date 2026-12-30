import { useCategories, useSaveCategories } from "@/entities/category";
import type { Category } from "@/entities/category";
import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { TrashIcon } from "@/shared/components/icons/commonIcons";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { IconButton } from "@/shared/components/ui/IconButton";
import { MoveButtons } from "@/shared/components/ui/MoveButtons";
import { countText } from "@/shared/lib/countText";
import { moveItem } from "@/shared/lib/moveItem";
import { notify } from "@/shared/lib/notify";
import { NewCategory } from "../components/NewCategory";

export function CategoriesPage() {
  const categoriesQuery = useCategories();
  const { mutate: saveCategories } = useSaveCategories();

  function removeCategory(categories: readonly Category[], category: Category) {
    if (category.titleCount > 0) {
      notify.error(`Move the ${countText(category.titleCount, "title")} out of ${category.name} first`);
      return;
    }
    saveCategories(categories.filter((known) => known.id !== category.id));
  }

  return (
    <PageColumns>
      <PageHeader title="Categories" description="The genres viewers browse by, in the order they appear in the app." />
      <QueryStateView query={categoriesQuery}>
        {(categories) => (
          <div className="max-w-2xl">
            <NewCategory
              takenNames={categories.map((category) => category.name)}
              onAdd={(name) => saveCategories([...categories, { id: crypto.randomUUID(), name, titleCount: 0 }])}
            />
            <ol>
              {categories.map((category, position) => (
                <li
                  key={category.id}
                  className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-line p-2"
                >
                  <span className="font-display text-4xl text-soft">{String(position + 1).padStart(2, "0")}</span>
                  <span>
                    <b className="block text-xl">{category.name}</b>
                    <span className="text-sm text-soft">{countText(category.titleCount, "title")}</span>
                  </span>
                  <span className="flex">
                    <MoveButtons
                      name={category.name}
                      onMove={(step) => saveCategories(moveItem(categories, position, step))}
                    />
                    <IconButton
                      label={`Delete ${category.name}`}
                      className="size-8 bg-transparent"
                      onClick={() => removeCategory(categories, category)}
                    >
                      <TrashIcon className="size-4" />
                    </IconButton>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </QueryStateView>
    </PageColumns>
  );
}
