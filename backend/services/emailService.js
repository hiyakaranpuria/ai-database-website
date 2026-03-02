import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

// Create a transporter using SMTP (Brevo)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: false, // Use TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Verify transporter on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ SMTP Configuration Error:', error.message);
  } else {
    console.log('✅ SMTP Server is ready to send emails');
  }
});

/**
 * @desc    Send OTP email to user
 * @param   {string} toEmail - Receipient email
 * @param   {string} otp - 6-digit verification code
 * @returns {Promise<Object>}
 */
export const sendOTP = async (toEmail, otp) => {
  const mailOptions = {
    from: process.env.FROM_EMAIL || process.env.SMTP_USER,
    to: toEmail,
    subject: 'Your MongoAssist Verification Code',
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #4F46E5;">MongoAssist Verification</h2>
        <p>Your verification code is:</p>
        <div style="background: #f4f7ff; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <h1 style="color: #4F46E5; font-size: 36px; letter-spacing: 10px; margin: 0;">${otp}</h1>
        </div>
        <p>This code will expire in <strong>10 minutes</strong>.</p>
        <p style="color: #666; font-size: 14px; margin-top: 30px;">
          If you didn't request this, please ignore this email.
        </p>
      </div>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✉️ Email sent:', info.messageId);
    return { success: true };
  } catch (error) {
    console.error('❌ Email error:', error);
    return { success: false, error: error.message };
  }
};
