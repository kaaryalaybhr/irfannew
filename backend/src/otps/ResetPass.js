const nodemailer = require("nodemailer");
const Mailgen = require("mailgen");
const User = require('../models/models');
const crypto = require('crypto');

exports.Reset = async (req, res) => {
  const userEmail = req.body.userEmail;
  try {
    const user = await User.findOne({ emailaddress: userEmail });
    if (!user) {
      return res.status(401).json({
        error: 'User not found!'
      });
    }
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();
    let response = {
      body: {
        name: "irfan",
        intro: "your RESET_LINK has arrived " + "http://localhost:3000/Forgetpsd" + "?userEmail=" + userEmail,
      }
    }
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: `${process.env.Email}`,
        pass: `${process.env.Pass}`
      }
    });
    let MailGenerator = new Mailgen({
      thene: "default",
      product: {
        name: "Mailgen",
        link: "http://mailgen.js/",
      }
    })
    let mail = MailGenerator.generate(response)
    let message = {
      from: `${process.env.Email}`,
      to: userEmail,
      subject: "Reset Password Link",
      html: mail
    }
    transporter.sendMail(message).then((info) => {
      return res.status(201).json({
        msg: "you should receive an email",
        info: info.messageId,
      })
    }).catch(error => {
      return res.status(500).json({ error })
    })
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}


exports.UpdatePassword = async (req, res) => {
  const {userEmail} = req.query;
  console.log('User Email:', userEmail); // this will log the value of userEmail to the console
  const { passwordNew, password } = req.body;
  try {
    const user = await User.findOne({ emailaddress: userEmail });
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email address!'
      });
    }
    if (passwordNew.trim() !== password.trim()) {
      return res.status(400).json({
        error: 'New password and confirm password do not match.'
      });
    }
    user.password = passwordNew;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    console.log(user.password);
    await user.save();
    return res.status(200).json({
      msg: 'Your password has been reset successfully!'
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
