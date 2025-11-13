import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransporter({
  service: 'gmail', // You can use other services like Outlook, Yahoo, etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use App Password for Gmail
  },
});

// Email template function
const generateRegistrationEmail = (employeeName, registrationLink, employeeId) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .details { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Octopus Technologies! 🐙</h1>
        </div>
        <div class="content">
          <h2>Hello ${employeeName},</h2>
          <p>We're excited to have you join our team at Octopus Technologies!</p>
          <p>Please complete your employee registration by clicking the button below:</p>
          
          <div style="text-align: center;">
            <a href="${registrationLink}" class="button">Complete Your Registration</a>
          </div>
          
          <div class="details">
            <h3>Your Employee Details:</h3>
            <p><strong>Employee ID:</strong> ${employeeId}</p>
            <p><strong>Registration Link:</strong> <a href="${registrationLink}">${registrationLink}</a></p>
          </div>
          
          <p><strong>Important Notes:</strong></p>
          <ul>
            <li>This link is unique to you and should not be shared</li>
            <li>Please complete your registration within 7 days</li>
            <li>If you face any issues, contact HR department</li>
          </ul>
          
          <p>Best regards,<br>Octopus Technologies HR Team</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send registration email
export const sendRegistrationEmail = async (employeeEmail, employeeName, registrationLink, employeeId) => {
  try {
    const mailOptions = {
      from: `"Octopus Technologies HR" <${process.env.EMAIL_USER}>`,
      to: employeeEmail,
      subject: `Welcome to Octopus Technologies - Complete Your Registration`,
      html: generateRegistrationEmail(employeeName, registrationLink, employeeId),
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Registration email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error sending registration email:', error);
    return { success: false, error: error.message };
  }
};

// Verify transporter configuration
export const verifyEmailTransporter = async () => {
  try {
    await transporter.verify();
    console.log('Email transporter is ready');
    return true;
  } catch (error) {
    console.error('Email transporter configuration error:', error);
    return false;
  }
};

export default transporter;