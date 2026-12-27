import type { Env } from "@/core/config";
import type { Mailer } from "@/core/mail";
import type { AuthRepository } from "../interfaces/AuthRepository";
import type { GoogleIdentity } from "../interfaces/GoogleIdentity";

export type AuthDependencies = Readonly<{
  env: Env;
  repository: AuthRepository;
  mailer: Mailer;
  googleIdentity: GoogleIdentity | null;
  readClock?: () => Date;
}>;
