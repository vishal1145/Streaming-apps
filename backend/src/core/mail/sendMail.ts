import { createTransport } from "nodemailer";
import { env } from "@/core/config";
import { logger } from "@/core/logging";
import type { MailMessage } from "./types/mail";

const _deliversMail = env.SMTP_URL !== undefined;
const _mailServer = _deliversMail ? createTransport(env.SMTP_URL) : createTransport({ jsonTransport: true });

export async function sendMail(message: MailMessage): Promise<void> {
  await _mailServer.sendMail({ from: env.MAIL_FROM, ...message });
  if (!_deliversMail) logger.info({ mail: message }, "No SMTP_URL is set, so this mail was logged, not sent.");
}
