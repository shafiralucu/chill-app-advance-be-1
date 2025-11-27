import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendVerification(to, token) {
  const url = `${process.env.BASE_URL}/api/verify-email?token=${encodeURIComponent(
    token
  )}`;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: "Verify your email - Chill App",
    html: `<p>Please verify your email by clicking this link:</p><p><a href="${url}">${url}</a></p>`,
  });
}
