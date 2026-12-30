export const SEEK_FRAMES_FOLDER = "frames";

export const SEEK_SHEET_NAMES = "sheet-%d.jpg";

export function seekSheetName(sheetNumber: number): string {
  return SEEK_SHEET_NAMES.replace("%d", String(sheetNumber));
}
