export type MailMessage = Readonly<{ to: string; subject: string; text: string; html?: string }>;
