const express=require("express")
const moongose=require("mongoose")


let userSchema=new moongose.Schema({
    name:{type:String},
    email:{type:String,required:true},
    Password:{type:String,required:true},
    role:{type:String,enum:["user","admin"]},
    createdAt:{Date}
})


let user=moongose.model("Users",userSchema)


module.exports=user