import type { ThemeName } from "@/core/theme/types/theme";

export type WorkspaceState = Readonly<{
  theme: ThemeName;
  changeTheme: (theme: ThemeName) => void;
}>;
