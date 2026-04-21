const express = require('express');
const nodemailer = require("nodemailer");
const contactRouter = express.Router();

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "elearninfotech1@gmail.com",
    pass: "pcln slkf ddks fryn",
  },
});

contactRouter.post('/contactus', async (req, res) => {
    try
    {
        const { name, phone, email, subject, message } = req.body;
        const mailOptions = {
            from: `${email}`,
            to: "enuttech@gmail.com",
            subject: "Contact Us Page",
            text: `Name is ${name}
Email is ${email}
Phone is ${phone},
Message is ${message}`,
            };
            await transport.sendMail(mailOptions);
            return res.status(200).send({ message: 'Mail Send Success...' });
    }
    catch(err)
    {
        res.status(400).send({message: 'Failed to send email', error: err.message});
    }
});

module.exports = contactRouter;