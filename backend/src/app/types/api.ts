import type { Mailer } from "@/core/mail";
import type { AuthRepository, GoogleIdentity } from "@/features/auth";

export type ApiParts = Readonly<{
  authRepository: AuthRepository;
  mailer: Mailer;
  googleIdentity: GoogleIdentity | null;
  readClock?: () => Date;
  release: () => Promise<void>;
}>;
