import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

// ✅ Send Email API
router.post("/send-email", async (req, res) => {
  const { to, subject, text, message } = req.body;

  try {
    // ✅ Setup transporter (Gmail with App Password)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Gmail address
        pass: process.env.EMAIL_PASS, // 16-char Google App Password
      },
    });

    // ✅ Use "text" if provided, otherwise "message"
    await transporter.sendMail({
      from:
        process.env.EMAIL_FROM || `"Octopus Admin" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text: text || message,
    });

    res.json({ success: true, message: "✅ Email sent successfully!" });
  } catch (error) {
    console.error("❌ Email send error:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "❌ Failed to send email",
        error: error.message,
      });
  }
});

export default router;
