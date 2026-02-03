const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    require:true
  }  ,
  email:{
    type:String,
    require:true,
    unique:true
  },
  usersname:{
    type:String,
    require:true,
    unique:true
  },
  photo:{
    type:String
  }
})

module.exports = mongoose.model("Users",userSchema);