const Login = require('../models/models');
const ErrorHandler = require('../util/errorhandler');
const catchAsyncErrors = require("../middleware/catchAsyncError");


//create user 
exports.createSignUp = catchAsyncErrors(async(req,res,next)=>{
    console.log(req.body);
    const login = await Login.create(req.body);
    res.status(201).json({
        sucess:true,
        login
    })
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
        message : "deatails deleted succesfully"
    })
})
