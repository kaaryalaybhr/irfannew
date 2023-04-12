const nodemailer = require("nodemailer");
const Mailgen = require("mailgen")

const OTP1 = async (req,res)=>{
  const {userEmail}= req.body;
  let testAccount = await nodemailer.createTestAccount()
  let config = {
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    }
  }
  const generateOTP = () => {
    const OTP = Math.floor(100000 + Math.random() * 900000);
    return OTP;
  };
  const OTP = generateOTP();
  let transporter  = nodemailer.createTransport(config)
  let MailGenerator = new Mailgen({
    thene:"default",
    product: {
      name:"Mailgen",
      link:"http://mailgen.js/",
    }
  })
  let response = {
    body : {
      name : "irfan",
      intro :"your OTP has arrived "+ OTP,
    }
  }
  let mail = MailGenerator.generate(response)
  let message = {
    from : testAccount.user,
    to : userEmail,
    subject : "OTP",
    html : mail
  }
  transporter.sendMail(message).then((info)=>{
    return res.status(201).json({
      msg:"you should receive an email",
      info : info.messageId,
      preview : nodemailer.getTestMessageUrl(info)
    })
  }).catch(error =>{
    return res.status(500).json({error})
  })
}

module.exports = OTP1;