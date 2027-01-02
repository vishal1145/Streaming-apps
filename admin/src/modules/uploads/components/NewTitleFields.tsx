import type { TitleKind } from "@/entities/title";
import { SelectField } from "@/shared/components/form/SelectField";
import { TextAreaField } from "@/shared/components/form/TextAreaField";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { TextField } from "@/shared/components/ui/TextField";
import { AGE_RATING_OPTIONS, KIND_OPTIONS, PUBLISH_OPTIONS } from "../lib/uploadOptions";
import type { NewTitleFieldsProps } from "../types/props";

export function NewTitleFields({ draft, categories, yearError, onChange }: NewTitleFieldsProps) {
  return (
    <>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextField
            label="Title name"
            maxLength={120}
            placeholder="Official display name"
            value={draft.name}
            onChange={(event) => onChange({ name: event.target.value })}
          />
        </div>
        <SelectField
          label="Kind"
          value={draft.kind}
          onChange={(event) => onChange({ kind: event.target.value as TitleKind })}
          options={KIND_OPTIONS}
        />
        <SelectField
          label="Age rating"
          value={draft.ageRating}
          onChange={(event) => onChange({ ageRating: event.target.value })}
          options={AGE_RATING_OPTIONS}
        />
        <TextField
          label="Original language"
          maxLength={60}
          placeholder="e.g. Hindi"
          value={draft.language}
          onChange={(event) => onChange({ language: event.target.value })}
        />
        <TextField
          label="Release year"
          inputMode="numeric"
          value={draft.releaseYearText}
          error={yearError}
          onChange={(event) => onChange({ releaseYearText: event.target.value })}
        />
        {categories.length > 0 ? (
          <div className="flex flex-col gap-2 sm:col-span-2">
            <span className="text-sm font-semibold text-strong">Category</span>
            <ChipGroup
              label="Category"
              selected={draft.category}
              onSelect={(category) => onChange({ category })}
              options={categories.map((entry) => ({ value: entry.name, label: entry.name }))}
            />
          </div>
        ) : null}
      </div>
      <details className="rounded-xl border border-line p-3">
        <summary className="cursor-pointer text-sm font-semibold text-strong">More details (optional)</summary>
        <div className="mt-3 flex flex-col gap-3">
          <TextField
            label="Short line"
            maxLength={300}
            placeholder="One-line hook shown on cards"
            value={draft.openingLine}
            onChange={(event) => onChange({ openingLine: event.target.value })}
          />
          <TextAreaField
            label="Synopsis"
            rows={3}
            maxLength={300}
            placeholder="Short summary for the title page"
            value={draft.synopsis}
            onChange={(event) => onChange({ synopsis: event.target.value })}
          />
          <SelectField
            label="Visibility"
            value={draft.publishStatus}
            onChange={(event) => onChange({ publishStatus: event.target.value as "DRAFT" | "PUBLISHED" })}
            options={PUBLISH_OPTIONS}
          />
        </div>
      </details>
    </>
  );
}
