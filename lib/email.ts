// lib/email.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (to: string, subject: string, body: string) => {
  await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to,
    subject,
    text: body,
  });
};