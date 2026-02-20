import nodemailer from "nodemailer";

export const sendOtpEmail = async ({ to, otp }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.example.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || "user",
      pass: process.env.SMTP_PASS || "pass"
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || "noreply@eduverse.com",
    to,
    subject: "EduVerse password reset OTP",
    text: `Your OTP is ${otp}. It expires in 10 minutes.`
  });
};
