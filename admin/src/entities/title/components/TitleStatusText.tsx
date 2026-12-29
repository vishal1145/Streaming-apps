import { StatusText } from "@/shared/components/ui/StatusText";
import { STATUS_LABEL, STATUS_TONE } from "../lib/titleTexts";
import type { TitleStatusTextProps } from "../types/props";

export function TitleStatusText({ status }: TitleStatusTextProps) {
  return <StatusText text={STATUS_LABEL[status]} tone={STATUS_TONE[status]} />;
}
