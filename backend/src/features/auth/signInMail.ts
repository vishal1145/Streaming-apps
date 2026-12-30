import type { MailMessage } from "@/core/mail";

const _BRAND = "Kissa Originals";
const _FONT = "font-family:Arial,Helvetica,sans-serif";

function _plainText(code: string, worksForMinutes: number): string {
  return [
    "Hello,",
    `Use this code to sign in to ${_BRAND}:`,
    code,
    `The code works for ${worksForMinutes} minutes and can be used once.`,
    `Never share this code with anyone. ${_BRAND} will never ask you for it.`,
    "If you did not try to sign in, you can ignore this email. Nobody can sign in without the code.",
    `Thank you,\nThe ${_BRAND} team`,
  ].join("\n\n");
}

function _designedText(code: string, worksForMinutes: number): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Your ${_BRAND} sign-in code</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f2ec">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f6f2ec">
      <tr>
        <td align="center" style="padding:32px 16px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background-color:#ffffff;border-radius:12px">
            <tr>
              <td style="padding:32px;${_FONT};font-size:16px;line-height:24px;color:#2a211c">
                <p style="margin:0 0 24px;font-size:20px;font-weight:bold">${_BRAND}</p>
                <p style="margin:0 0 16px">Hello,</p>
                <p style="margin:0 0 16px">Use this code to sign in to ${_BRAND}:</p>
                <p style="margin:0 0 16px;padding:16px;background-color:#f6f2ec;border-radius:8px;text-align:center;font-size:32px;line-height:40px;font-weight:bold;letter-spacing:6px">${code}</p>
                <p style="margin:0 0 16px">The code works for ${worksForMinutes} minutes and can be used once.</p>
                <p style="margin:0 0 16px"><strong>Never share this code with anyone.</strong> ${_BRAND} will never ask you for it.</p>
                <p style="margin:0 0 24px;font-size:14px;line-height:20px;color:#6b5d54">If you did not try to sign in, you can ignore this email. Nobody can sign in without the code.</p>
                <p style="margin:0">Thank you,<br />The ${_BRAND} team</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function signInMail(email: string, code: string, worksForMinutes: number): MailMessage {
  return {
    to: email,
    subject: `Your ${_BRAND} sign-in code`,
    text: _plainText(code, worksForMinutes),
    html: _designedText(code, worksForMinutes),
  };
}
