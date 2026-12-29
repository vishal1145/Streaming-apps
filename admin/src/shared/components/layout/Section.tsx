import { classNames } from "@/shared/lib/classNames";
import type { SectionProps } from "@/shared/types";

export function Section({ title, note, action, className, children }: SectionProps) {
  return (
    <section className={classNames("mt-11", className)}>
      <div className="mb-3.5 flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-extrabold tracking-tight text-strong">{title}</h2>
        {note ? <span className="text-sm text-soft">{note}</span> : null}
        {action}
      </div>
      {children}
    </section>
  );
}
