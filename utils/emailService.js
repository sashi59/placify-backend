const transporter = require('../config/email');

const sendEmail = async (to, subject, text, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email: ', error);
    return false;
  }
};

// Email templates
const applicationSubmittedTemplate = (studentName, companyName, jobTitle) => {
  return `
    <h2>Job Application Submitted</h2>
    <p>Dear ${studentName},</p>
    <p>Your application for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been successfully submitted.</p>
    <p>We will notify you about further updates regarding your application.</p>
    <br>
    <p>Best regards,<br>Placify Team</p>
  `;
};

const roundUpdateTemplate = (studentName, companyName, roundName, status) => {
  return `
    <h2>Round Update</h2>
    <p>Dear ${studentName},</p>
    <p>Your ${roundName} round at <strong>${companyName}</strong> has been updated to: <strong>${status}</strong>.</p>
    <p>Please check your dashboard for more details.</p>
    <br>
    <p>Best regards,<br>Placify Team</p>
  `;
};

const selectionTemplate = (studentName, companyName, jobTitle) => {
  return `
    <h2>Congratulations!</h2>
    <p>Dear ${studentName},</p>
    <p>We are pleased to inform you that you have been selected for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong>.</p>
    <p>Please check your dashboard for further instructions.</p>
    <br>
    <p>Best regards,<br>Placify Team</p>
  `;
};

module.exports = {
  sendEmail,
  applicationSubmittedTemplate,
  roundUpdateTemplate,
  selectionTemplate,
};