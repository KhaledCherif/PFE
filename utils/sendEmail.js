const nodemailer = require("nodemailer");

const sendEmail = async (email, subject, message) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.office365.com",
        port: 587,
        secure: false, // Use STARTTLS for security (recommended)
        auth: {
            user: process.env.EMAIL, // Use your Outlook email address
            pass: process.env.PASSWORD, // Use your Outlook password
        },
    });

    await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject,
        text: message,
    });
};

module.exports = sendEmail;
