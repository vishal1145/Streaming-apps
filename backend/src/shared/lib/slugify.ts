const _ACCENT_MARKS = /\p{Diacritic}/gu;
const _NOT_LETTER_OR_DIGIT = /[^\p{Letter}\p{Number}]+/gu;
const _LEADING_DASH = /^-/u;
const _TRAILING_DASH = /-$/u;

export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(_ACCENT_MARKS, "")
    .toLowerCase()
    .replace(_NOT_LETTER_OR_DIGIT, "-")
    .replace(_LEADING_DASH, "")
    .replace(_TRAILING_DASH, "");
}
