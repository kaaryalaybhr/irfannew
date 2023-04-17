const User = require('../models/models');
const ErrorHandler = require('../util/errorhandler');
const catchAsyncErrors = require("../middleware/catchAsyncError");
const sendToken = require("../util/JWTToken");

//create user 
exports.createSignUp = catchAsyncErrors(async(req,res,next)=>{
    console.log(req.body);
    const login = await User.create(req.body);
    
    // const token = User.getJWTToken();
    
    // res.status(201).json({
    //     sucess:true,
    //     token
    // })
    sendToken( User, 201, res);
})

//Login User
exports.loginUser = catchAsyncErrors(async(req,res,next)=>{
    const {emailaddress,password} = req.body;
    //checking if user has given password and email 
    if(!emailaddress || !password){
        return next(new ErrorHandler("Please enter Email & Password"))
    }
    const user = User.findOne({emailaddress}).select("+password");

    if(!user){
        return next(new ErrorHandler("Invalid User",401));
    }

    const isPasswordMatched = await User.comparePassword(password);
    
    if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid User",401));
    }
    const token = User.getJWTToken();
    
    res.status(200).json({
        sucess:true,
        token
    })
    // sendToken( User, 200, res);
})

//Get All Details
exports.login = catchAsyncErrors(async(req,res)=>{
    const products = await Login.find();
    res.status(200).json({
        sucess:true,
        products
    })
})

//get details Login
exports.getLoginDetails = catchAsyncErrors(async(req,res,next)=>{
    
    const details = await Login.findById(req.params.id);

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
    let details = await Login.findById(req.params.id);
    if(!details){
        return next(new ErrorHandler("Details not Found", 404));
    }
        details = await Login.findByIdAndUpdate(req.params.id,req.body,{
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
    const details = await Login.findById(req.params.id);

    if(!details){
        return next(new ErrorHandler("Details not Found", 404));
    }
    await details.remove();
    res.status(200).json({
        sucess:true,
        message : "details deleted succesfully"
    })
})