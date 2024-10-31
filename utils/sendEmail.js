const nodemailer = require("nodemailer");

const sendEmail = async (email, subject, message) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "cherifkhaled.tn@gmail.com",
            pass: "jgwvqdunrtdxwsfe",
        },
    });

    await transporter.sendMail({
        from: "cherifkhaled.tn@gmail.com",
        to: email,
        subject,
        text: message,
    });

    console.log("emailsent");
};

module.exports = sendEmail;
