const nodemailer = require("nodemailer");
const Mailgen = require("mailgen");

const OTP1 = async (req,res)=>{
  const {userEmail}= req.body;
  const generateOTP = () => {
    const OTP = Math.floor(100000 + Math.random() * 900000);
    return OTP;
  };
  const OTP = generateOTP();
  let response = {
    body : {
      name : "irfan",
      intro :"your OTP has arrived "+ OTP,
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
    thene:"default",
    product: {
      name:"Mailgen",
      link:"http://mailgen.js/",
    }
  }) 
  let mail = MailGenerator.generate(response)
  let message = {
    from : `${process.env.Email}`,
    to : userEmail,
    subject : "OTP",
    html : mail
  }
  transporter.sendMail(message).then((info)=>{
    return res.status(201).json({
      msg:"you should receive an email",
      info : info.messageId,
    })
  }).catch(error =>{
    return res.status(500).json({error})
  })
}
module.exports = OTP1;