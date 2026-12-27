"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

const TO = "home.improvement010@gmail.com";

const schema = z.object({
  service: z.string().min(1).max(300),
  message: z.string().trim().min(5).max(1000),
  address: z.string().trim().min(3).max(200),
  pin: z.string().max(120),
  time: z.string().max(20),
  date: z.string().max(10),
  name: z.string().trim().min(2).max(60),
  surname: z.string().trim().min(2).max(60),
  phone: z.string().trim().min(9).max(20),
  email: z.email(),
  contactBy: z.enum(["WhatsApp", "Email", "Phone call"]),
  company: z.string().max(200), // bot trap
});

export type Quote = z.infer<typeof schema>;

export async function emailQuote(input: Quote): Promise<boolean> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return false;

  const q = parsed.data;
  if (q.company) return true; // bots get a fake success

  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
    return false;
  }

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });

    await transport.sendMail({
      from: `"TtFRECH website" <${GMAIL_USER}>`,
      to: TO,
      replyTo: q.email,
      subject: `Quote request: ${q.service} (${q.name} ${q.surname})`,
      text: [
        `Name: ${q.name}`,
        `Surname: ${q.surname}`,
        `Phone: ${q.phone}`,
        `Email: ${q.email}`,
        `Prefers: ${q.contactBy}`,
        `Address: ${q.address}`,
        `Map pin: ${q.pin || "-"}`,
        `Service: ${q.service}`,
        `Best time: ${q.time}`,
        `Preferred date: ${q.date || "-"}`,
        "",
        q.message,
      ].join("\n"),
    });
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}
