import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const MAIL_FROM = process.env.MAIL_FROM;
const MAIL_TO = process.env.MAIL_TO;

if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
  console.error("❌ SMTP configuration is incomplete.");
}

if (!MAIL_FROM || !MAIL_TO) {
  console.error("❌ MAIL_FROM or MAIL_TO is not configured.");
}

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

export const sendEmail = async ({
  subject,
  text,
}: {
  subject: string;
  text: string;
}) => {
  if (!MAIL_FROM || !MAIL_TO) {
    throw new Error("MAIL_FROM or MAIL_TO is not configured");
  }

  try {
    console.log("📧 Sending email...");
    console.log("From:", MAIL_FROM);
    console.log("To:", MAIL_TO);

    const info = await transporter.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      subject,
      text,
    });

    console.log("✅ Email sent successfully");
    console.log("Message ID:", info.messageId);

    return info;
  } catch (error) {
    console.error("❌ Nodemailer error:", error);
    throw error;
  }
};