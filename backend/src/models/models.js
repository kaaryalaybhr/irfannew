const mongoose = require('mongoose');
const bcrypt = require("bcrypt");
const validator = require("validator");
const jwt = require ("jsonwebtoken")
const crypto = require('crypto');

// const cypherKey = "mySecretKey";


const UserSchema = mongoose.Schema({
    name :{
        type:String,
        required:true,
        maxLength:40,
        minLength:2
    },
    emailaddress:{
        type:String,
        required:true,
        unique:true,
        validate: validator.isEmail
    },
    password:{
        type:String,
        required:true,
        Select:false
    },
    phone:{
        type: Number,
        required:true
    },
    role:{
        type: String,   
        required : true
    },
    popup:{
        type:String,
        required:true,
    },
    radioButtons:{
        type:String,
        require:true
    },
    otp:{
        type:Number,
        required:true
    },
    resetPasswodToken : String,
    resetPasswodExpire : String,
})

//password hashing 
UserSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        next();
    }
    this.password = await bcrypt.hash(this.password,10);
});
  

//JWT token
UserSchema.statics.getJWTToken = function (){
    return jwt.sign({id:this.id}, process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRE,
    });
};

 //compare password
 UserSchema.statics.comparePassword = async function(enteredpassword){
    return await bcrypt.compare(enteredpassword, this.password);
}

//generating reset password token

UserSchema.statics.getResetPasswordToken = function(){
    //Generating Token
    const resetToken = crypto.randomBytes(20).toString("hex");

    //Hashing and add to userSchema
    this.resetPasswodToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    this.resetPasswodExpire = Date.now()+15*60*1000;

    return resetToken;
};


module.exports = mongoose.model("SignUp", UserSchema);