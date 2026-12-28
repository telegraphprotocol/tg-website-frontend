"use server";

import nodemailer from "nodemailer";
import { JOBS } from "@/content/careers/jobs";

const TO = "info@telegraphprotocol.com";

export async function submitApplication(slug: string, data: FormData): Promise<{ error?: string }> {
  // The role comes from the job list, so the subject cannot be edited by the applicant.
  const job = JOBS.find((j) => j.slug === slug);
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const name = get("name").replace(/[\r\n]+/g, " ");
  const email = get("email");
  const link = get("link");
  const message = get("message");

  if (
    !job ||
    !name || name.length > 100 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || email.length > 200 ||
    !link || link.length > 300 ||
    !message || message.length > 5000
  ) {
    return { error: "Please check the form fields and try again." };
  }

  try {
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY ?? "",
        response: get("cf-turnstile-response"),
      }),
    });
    // Also covers a blocked or unloaded widget, which sends no token.
    if (!(await verify.json()).success) {
      return { error: `Captcha check failed. Please try again, or email ${TO} instead.` };
    }

    await nodemailer
      .createTransport({
        host: process.env.SMTP_HOST ?? "smtp.office365.com",
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: false,
        requireTLS: true,
        auth: { user: process.env.OUTLOOK_USER, pass: process.env.OUTLOOK_PASS },
      })
      .sendMail({
        from: `"Telegraph Careers" <${process.env.OUTLOOK_USER}>`,
        to: TO,
        replyTo: email,
        subject: `Application: ${job.title} - ${name}`,
        text: `Role: ${job.title}\nName: ${name}\nEmail: ${email}\nLink: ${link}\n\n${message}`,
      });
  } catch (err) {
    console.error("careers application failed", err);
    return { error: `We couldn't send your application. Please email ${TO} instead.` };
  }

  return {};
}
