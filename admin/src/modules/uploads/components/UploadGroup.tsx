import { UPLOAD_STEPS } from "@/entities/upload";
import { Section } from "@/shared/components/layout/Section";
import { countText } from "@/shared/lib/countText";
import type { UploadGroupProps } from "../types/props";
import { UploadRow } from "./UploadRow";

export function UploadGroup({ heading, emptyText, uploads }: UploadGroupProps) {
  return (
    <Section title={heading} note={countText(uploads.length, "file")}>
      {uploads.length === 0 ? <p className="text-soft">{emptyText}</p> : null}
      {uploads.length > 0 ? (
        <div
          aria-hidden="true"
          className="hidden px-2.5 lg:grid lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_13rem] lg:gap-4.5"
        >
          <span />
          <span className="grid grid-cols-5 gap-0.75 text-center font-mono text-xs text-soft">
            {UPLOAD_STEPS.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </span>
        </div>
      ) : null}
      {uploads.map((upload) => (
        <UploadRow key={upload.id} upload={upload} />
      ))}
    </Section>
  );
}
