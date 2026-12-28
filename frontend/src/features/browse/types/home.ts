import type { ButtonTone } from "@/shared/types";

export type HomeIntroText = Readonly<{
  heading: string;
  explanation: string;
  action: string;
  address: string;
  tone: ButtonTone;
}>;
