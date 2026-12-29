import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/components/ui/Button";
import { TextField } from "@/shared/components/ui/TextField";
import { NEW_CATEGORY_SCHEMA } from "../schemas/categorySchemas";
import type { NewCategoryForm, NewCategoryProps } from "../types/category";

export function NewCategory({ takenNames, onAdd }: NewCategoryProps) {
  const { register, handleSubmit, setError, reset, formState } = useForm<NewCategoryForm>({
    resolver: zodResolver(NEW_CATEGORY_SCHEMA),
    defaultValues: { name: "" },
  });

  function addCategory({ name }: NewCategoryForm) {
    const isTaken = takenNames.some((taken) => taken.toLowerCase() === name.toLowerCase());
    if (isTaken) {
      setError("name", { message: `${name} is already there.` });
      return;
    }
    onAdd(name);
    reset();
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void handleSubmit(addCategory)(event)}
      className="mb-5 flex items-start gap-2.5"
    >
      <div className="flex-1">
        <TextField
          label="New category"
          placeholder="For example, Documentary"
          error={formState.errors.name?.message}
          {...register("name")}
        />
      </div>
      <Button type="submit" tone="solid" className="mt-7.5">
        Add
      </Button>
    </form>
  );
}
