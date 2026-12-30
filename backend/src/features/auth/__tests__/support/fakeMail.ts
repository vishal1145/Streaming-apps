import type { MailMessage } from "@/core/mail";

export const sentMail: MailMessage[] = [];

let isMailServerDown = false;

export function breakMailServer(isDown: boolean): void {
  isMailServerDown = isDown;
}

export async function sendMail(message: MailMessage): Promise<void> {
  if (isMailServerDown) throw new Error("The mail server refused the message.");
  sentMail.push(message);
}

export function lastCode(): string {
  return /\d{6}/u.exec(sentMail.at(-1)?.text ?? "")?.[0] ?? "";
}
