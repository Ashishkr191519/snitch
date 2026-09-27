import nodemailer from "nodemailer";
import { ConfigDB } from "../config/config.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: ConfigDB.GOOGLE_USER,
    clientId: ConfigDB.GOOGLE_CLIENT_ID,
    clientSecret: ConfigDB.GOOGLE_CLIENT_SECRET,
    refreshToken: ConfigDB.GOOGLE_REFRESH_TOKEN,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});


export const sendEmail = async ({ to, subject, html, text }) => {
  const mailOptions = {
    from: `"Snitch" <${ConfigDB.GOOGLE_USER}>`,
    to,
    subject,
    text,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

