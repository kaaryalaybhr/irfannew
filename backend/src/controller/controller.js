const User = require('../models/models');
const ErrorHandler = require('../util/errorhandler');
const catchAsyncErrors = require("../middleware/catchAsyncError");
const sendToken = require("../util/JWTToken");
const bcrypt = require("bcrypt");
const sendEmail = require("../otps/ResetPass");

//create user 
exports.createSignUp = catchAsyncErrors(async(req,res,next)=>{
    console.log(req.body);
    const login = await User.create(req.body);
    
    sendToken( User, 201, res);
})

//Login User
exports.loginUser = (req, res, next) => {
  User.findOne({ emailaddress: req.body.emailaddress }).then(
    (user) => {
      if (!user) {
        return res.status(401).json({
          error: 'User not found!'
        });
      }

      bcrypt.compare(req.body.password, user.password).then(
        (valid) => {
          if (!valid) {
            return res.status(401).json({
              error: 'Incorrect password!'
            });
          }
          // Generate token and send response
          const token = 'token'; // Replace with actual token generation logic
          sendToken( User, 200, res);
        }
      ).catch(
        (error) => {
          res.status(500).json({
            error: error.message
          });
        }
      );
    }
  ).catch(
    (error) => {
      res.status(500).json({
        error: error.message
      });
    }
  );
};

//forget password
exports.forgetPassword = catchAsyncErrors (async(req,res,next)=>{
  const user = await User.findOne({ emailaddress: req.body.emailaddress });
if(!user){
  return next(new ErrorHandler("User not found", 404));
}
//Get ResetPassword Token
const resetToken = user.getRestPasswordToken();

await user.save({validateBeforeSave: false});

const ResetPasswordUrl = `http://${res.get("host")}/api/v1/password/reset/${resetToken}`
const message = `Your Password Reset Token :- \n\n ${ResetPasswordUrl} \n\n If you have not Requested this email then please ignore it`;

try {
  await sendEmail({
    emailaddress: user.emailaddress,
    subject: "Password Reset",
    message,
  });

  res.status(200).json({
    success: true,
    message: `Email sent to ${user.emailaddress} successfully`,
  })
  
} catch (error) {
  user.resetPasswodToken = undefined;
  user.resetPasswodExpire = undefined;

  await user.save({validateBeforeSave: false});

  return next(new ErrorHandler(error.message,500) )
}

})


// logout Account
exports.logout = catchAsyncErrors (async(req,res,next)=>{
  res.cookie('token',null,{
    expires: new Date(Date.now()),
    httpOnly:true,
  });

  res.status(200).json({
    sucess:true,
    message:"logout successfull"
  })
});

//Get All Details
exports.login = catchAsyncErrors(async(req,res)=>{
    const products = await User.find();
    res.status(200).json({
        sucess:true,
        products
    })
})

//get details Login
exports.getLoginDetails = catchAsyncErrors(async(req,res,next)=>{
    
    const details = await User.findById(req.params.id);

    if(!details){
        return next(new ErrorHandler("Details not Found", 404));
    }
    res.status(200).json({
        sucess:true,
        details
    })
})

//Update Product
exports.updatelogin = catchAsyncErrors(async(req,res,next)=>{
    let details = await User.findById(req.params.id);
    if(!details){
        return next(new ErrorHandler("Details not Found", 404));
    }
        details = await User.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true,
            useFindAndModify:false
        });
        res.status(200).json({
            sucess:true,
            details
        })
    })

//delete
exports.deleteLogin = catchAsyncErrors(async (req,res,next)=>{
    const details = await User.findById(req.params.id);

    if(!details){
        return next(new ErrorHandler("Details not Found", 404));
    }
    await details.remove();
    res.status(200).json({
        sucess:true,
        message : "details deleted succesfully"
    })
})