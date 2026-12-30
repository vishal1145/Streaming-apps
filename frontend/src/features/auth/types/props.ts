import type { ReactNode } from "react";
import type { Viewer } from "@/core/auth";

export type SignInScreenProps = Readonly<{ problemCode?: string; nextPath?: string }>;

export type SignInFormProps = SignInScreenProps;

export type GoogleSignInProps = Readonly<{ nextPath: string | undefined }>;

export type SignInStepProps = Readonly<{
  problem: string | undefined;
  isBusy: boolean;
  onSubmit: (typedText: string) => void;
}>;

export type EmailStepProps = SignInStepProps & Readonly<{ defaultEmail: string }>;

export type CodeStepProps = SignInStepProps & Readonly<{ email: string; onChangeEmail: () => void }>;

export type RequireAccountProps = Readonly<{ children: ReactNode }>;

export type RequireGuestProps = Readonly<{ leaveTo: string; children: ReactNode }>;

export type AccountMenuProps = Readonly<{ viewer: Viewer }>;
