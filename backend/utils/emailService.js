import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendEmail = async ({ to, subject, html }) => {
  return await transporter.sendMail({
    from: `"BizConnect" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    html
  });
};

export const verifyEmailConnection = async () => {
  return await transporter.verify();
};

export default transporter;