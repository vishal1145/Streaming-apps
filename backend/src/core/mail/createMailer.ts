import { createTransport } from "nodemailer";
import type { Logger } from "pino";
import type { Env } from "@/core/config";
import type { Mailer } from "./interfaces/Mailer";

export function createMailer(env: Env, logger: Logger): Mailer {
  const deliversMail = env.SMTP_URL !== undefined;
  const transport = deliversMail ? createTransport(env.SMTP_URL) : createTransport({ jsonTransport: true });

  return {
    async send(message) {
      await transport.sendMail({ from: env.MAIL_FROM, ...message });
      if (!deliversMail) logger.info({ mail: message }, "No SMTP_URL is set, so this mail was logged, not sent.");
    },
  };
}
