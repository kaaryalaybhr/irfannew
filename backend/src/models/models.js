const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    name :{
        type:String,
        required:true
    },
    emailaddress:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    // phonenumber:{
    //     type: Number,
    //     required:true
    // },
})
module.exports = mongoose.model("SignUp", UserSchema);