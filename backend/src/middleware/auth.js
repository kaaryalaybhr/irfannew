const jwt = require("jsonwebtoken");
const ErrorHandler = require("../util/errorhandler");
const catchAsyncError = require("./catchAsyncError");
const User = require ("../models/models")

exports.isAuthentication = catchAsyncError(async (req,res,next)=>{
    const {token} = req.cookies;
    if(!token){
        return next(new ErrorHandler("please Login Access",401))
    }
    const decodeDate = jwt.verify(token,process.env.JWT_SECRET);
    req.user=await User.findById(decodeDate.id); 
    next();
    
}) ;

exports.authorizeRoles = (...roles) =>{
    return (req,res,next) =>{
        if(roles.includes(req.User.role)){
            return next(
            new ErrorHandler(`Role:${req.User.role} is not allowed to acess this resource`,403))
        }
        next();
    };

}