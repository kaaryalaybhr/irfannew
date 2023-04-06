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
    phone:{
        type: Number,
        required:true
    },
})
module.exports = mongoose.model("SignUp", UserSchema);


const dropdownSchema = new mongoose.Schema({
    dropdownOptions: {
      type: [{
        label: String,
        value: String,
      }],
      required: true,
      options: [{
        label: 'Option 1',
        value: 'option1',
        
      }, {
        label: 'Option 2',
        value: 'option2',
      }, {
        label: 'Option 3',
        value: 'option3',
      }],
    },
});
module.exports = mongoose.model("Dropdown", dropdownSchema);
