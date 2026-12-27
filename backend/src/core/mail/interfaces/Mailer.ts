import type { MailMessage } from "../types/mail";

export interface Mailer {
  readonly send: (message: MailMessage) => Promise<void>;
}
