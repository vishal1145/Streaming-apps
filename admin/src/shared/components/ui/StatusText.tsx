import { classNames } from "@/shared/lib/classNames";
import type { StatusTextProps, StatusTone } from "@/shared/types";

const _CLASS_BY_TONE: Record<StatusTone, string> = {
  plain: "text-soft",
  ok: "text-ok",
  warn: "text-warn",
  bad: "text-bad",
};

export function StatusText({ text, tone = "plain" }: StatusTextProps) {
  return (
    <span className={classNames("text-xs font-bold tracking-widest uppercase", _CLASS_BY_TONE[tone])}>{text}</span>
  );
}
