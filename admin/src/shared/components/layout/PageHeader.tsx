import type { PageHeaderProps } from "@/shared/types";

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl leading-none text-strong uppercase sm:text-6xl">{title}</h1>
        {description ? <p className="mt-3 max-w-[58ch] text-lg text-pretty text-soft">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
