import type { SectionHeadingProps } from "@/shared/types";

export function SectionHeading({ title, note, action }: SectionHeadingProps) {
  return (
    <header className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 px-1">
      <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
      {note ? <p className="text-sm text-soft">{note}</p> : null}
      {action ? <span className="ml-auto">{action}</span> : null}
    </header>
  );
}
