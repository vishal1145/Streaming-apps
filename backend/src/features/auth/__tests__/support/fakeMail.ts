import type { MailMessage } from "@/core/mail";

export const sentMail: MailMessage[] = [];

export async function sendMail(message: MailMessage): Promise<void> {
  sentMail.push(message);
}

export function lastCode(): string {
  return /\d{6}/u.exec(sentMail.at(-1)?.text ?? "")?.[0] ?? "";
}
