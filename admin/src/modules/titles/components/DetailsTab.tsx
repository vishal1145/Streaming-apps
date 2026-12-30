import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useCategories } from "@/entities/category";
import { useTitleActions } from "@/entities/title";
import { SelectField } from "@/shared/components/form/SelectField";
import { TextAreaField } from "@/shared/components/form/TextAreaField";
import { Button } from "@/shared/components/ui/Button";
import { ChipGroup } from "@/shared/components/ui/ChipGroup";
import { TextField } from "@/shared/components/ui/TextField";
import { notify } from "@/shared/lib/notify";
import { AGE_RATING_OPTIONS, KIND_OPTIONS } from "../lib/titleOptions";
import { TITLE_DETAILS_SCHEMA } from "../schemas/titleSchemas";
import type { TitleDetailsForm, TitleDetailsInput } from "../types/editor";
import type { TitleProps } from "../types/props";

export function DetailsTab({ title }: TitleProps) {
  const { update } = useTitleActions();
  const { data: categories = [] } = useCategories();
  const { register, control, handleSubmit, formState } = useForm<TitleDetailsInput, unknown, TitleDetailsForm>({
    resolver: zodResolver(TITLE_DETAILS_SCHEMA),
    defaultValues: {
      ...title,
      category: title.category ?? "",
      releaseYear: title.releaseYear ?? new Date().getFullYear(),
    },
  });
  const { errors } = formState;

  function saveDetails({ category, ...details }: TitleDetailsForm) {
    const isKnownCategory = categories.some((known) => known.name === category);
    const change = isKnownCategory ? { ...details, category } : details;
    update.mutate({ titleId: title.id, change }, { onSuccess: () => notify.success("Details saved") });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(saveDetails)(event)}
      className="grid max-w-3xl gap-5 sm:grid-cols-2"
    >
      <div className="sm:col-span-2">
        <TextField label="Name" error={errors.name?.message} {...register("name")} />
      </div>
      <div className="sm:col-span-2">
        <TextAreaField
          label="Synopsis"
          rows={3}
          hint="One or two sentences, shown under the name."
          error={errors.synopsis?.message}
          {...register("synopsis")}
        />
      </div>
      <SelectField label="Kind" options={KIND_OPTIONS} {...register("kind")} />
      <TextField label="Year" inputMode="numeric" error={errors.releaseYear?.message} {...register("releaseYear")} />
      <TextField label="Original language" error={errors.language?.message} {...register("language")} />
      <SelectField label="Suitable for" options={AGE_RATING_OPTIONS} {...register("ageRating")} />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-sm font-semibold">Category</span>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <ChipGroup
              label="Category"
              options={categories.map((category) => ({ value: category.name, label: category.name }))}
              selected={field.value}
              onSelect={field.onChange}
            />
          )}
        />
      </div>
      <Button type="submit" tone="solid" isBusy={update.isPending} className="justify-self-start">
        Save details
      </Button>
    </form>
  );
}
