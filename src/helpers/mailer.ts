import "server-only";
import nodemailer from "nodemailer";

function createTransporter() {
  const readEnv = (name: string): string | undefined => process.env[name];

  const host = readEnv("MAILTRAP_HOST");
  const port = Number(readEnv("MAILTRAP_PORT"));
  const user = readEnv("MAILTRAP_USER");
  const password = readEnv("MAILTRAP_PASSWORD");

  if (!host || !port || !user || !password) {
    throw new Error("Mailtrap environment variables are missing");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass: password,
    },
  });
}

export async function sendVerificationEmail(
  email: string,
  verificationUrl: string
) {
  const transporter = createTransporter();

  return transporter.sendMail({
    from: {
      name: "Finova",
      address: "hello@finova.test",
    },
    to: email,
    subject: "Verify your Finova email",
    text: `Welcome to Finova! Verify your email using this link: ${verificationUrl}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto;">
        <h2>Welcome to Finova!</h2>
        <p>Thanks for creating your Finova account.</p>
        <p>Click the button below to verify your email address.</p>
        <a
          href="${verificationUrl}"
          style="display: inline-block; padding: 12px 20px; background: #16a34a; color: white; text-decoration: none; border-radius: 6px;"
        >
          Verify Email
        </a>
        <p>This link will expire after 30 minutes.</p>
        <p>If you didn't create this account, you can ignore this email.</p>
      </div>
    `,
  });
}

export async function sendResendVerificationEmail(
  email: string,
  verificationUrl: string
) {
  const transporter = createTransporter();

  return transporter.sendMail({
    from: {
      name: "Finova",
      address: "hello@finova.test",
    },
    to: email,
    subject: "Verify your Finova email address",
    text: `Please verify your Finova email using this link: ${verificationUrl}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px;">
        <h2>Verify your Finova email</h2>
        <p>You requested a new verification link for your Finova account.</p>
        <p>
          <a
            href="${verificationUrl}"
            style="display: inline-block; background: #10b981; color: #ffffff; padding: 12px 20px; text-decoration: none; border-radius: 6px;"
          >
            Verify Email
          </a>
        </p>
        <p>This link expires after 30 minutes.</p>
        <p>If you did not request this email, you can ignore it.</p>
      </div>
    `,
  });
}