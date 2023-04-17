// const otp = require("./otp")


const OTP = ((req,res,next)=>{
const {userInput} = req.body; // Get the OTP code from the request body
//   const code = otp.generate(); // Generate the OTP code
  const isValid = otp.check(userInput); // Verify the OTP code
  
  if (isValid) {
    res.json({ verified: true }); // Return verification result
  } else {
    res.json({ verified: false }); // Return verification result
  }
});

module.exports = OTP;
