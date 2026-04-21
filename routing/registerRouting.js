const express = require('express');
const nodemailer = require("nodemailer");
const Register = require('../model/registerModel');
const registerRouter = express.Router();

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "elearninfotech1@gmail.com",
    pass: "pcln slkf ddks fryn",
  },
});



registerRouter.post('/register', async (req, res) => {
    try
    {
        const registerdata = new Register(req.body);
        const result = await registerdata.save();
        if(result._id)
        {
            res.status(200).send({message: 'Register Added Successfully'});
        }
        else        {
            res.status(400).send({message: 'Failed to add register'});
        }
    }
    catch(err)
    {
        res.status(400).send({message: 'Failed to add register', error: err.message});
    }
});

registerRouter.post('/forgotpassword', async (req, res) => {
    try
    {
        const { email } = req.body;
        const user = await Register.findOne({ email: email });
        if (!user)        {
            return res.status(200).send({ message: 'User not found' });
        }
        else
        {
            const mailOptions = {
            from: "elearninfotech1@gmail.com",
            to: "enuttech@gmail.com",
            subject: "Forgot Password",
            text: `Password is ${user.password}`,
            };
            await transport.sendMail(mailOptions);
            return res.status(200).send({ message: 'Password reset email sent' });
        }
    }
    catch(err)
    {
        res.status(400).send({message: 'Failed to add register', error: err.message});
    }
});


registerRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Register.findOne({ email: email });
        if (!user)
        {
            return res.status(400).send({ message: 'User not found' });
        }
        else if (user.password !== password)
        {
            return res.status(400).send({ message: 'Invalid password' });
        }
        else
        {
            return res.status(200).send({ message: 'Login successful' });
        }

    }
    catch (err) {
        res.status(400).send({ message: 'Login failed', error: err.message });
    }   
        
 })


module.exports = registerRouter;