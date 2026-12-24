import nodemailer from "nodemailer";
import { escapeHtml } from "./html";
import type { ContactFormData } from "./validation";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
});

export async function sendContactEmail({ name, email, message }: ContactFormData) {
  await transporter.sendMail({
    from: { name, address: process.env.GMAIL_USER ?? "" },
    to: process.env.RECIPIENT_EMAIL,
    replyTo: email,
    subject: `Portfolio: message from ${name.replace(/[\r\n]+/g, " ")}`,
    text: `${message}\n\n${name}\n${email}`,
    // Everything here was typed by a visitor, so it is escaped before it becomes HTML.
    html: `<div style="font:16px/1.5 sans-serif"><p style="white-space:pre-wrap">${escapeHtml(message)}</p><p><b>${escapeHtml(name)}</b><br>${escapeHtml(email)}</p></div>`,
  });
}
