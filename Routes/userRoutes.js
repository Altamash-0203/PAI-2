const express=require("express")
const mongoose=require("mongoose")
const users=require("./models/user")
const vehicles=require("./models/vehicle")
const nodeMailer=require("nodemailer")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")



const router=express.Router()

// User Routes

//register
router.post("/register",async(req,res)=>{
    let {email,password,role}=req.body

    //check user is new or not
    let u=await users.find({email:email})

    if(u) return res.send("Go to Login Page")
    let hash=bcrypt.hash(password,10)
let token=jwt.sign({email},secrete,{expiresIn:"1h"})
    let reg=await User.Create({email:email,password:hash,role:role})
 
    res.send({message:"User Registerd success",token})
})



//login
router.post("/login",async(req,res)=>{
    let {email,password,role}=req.body
    let t=req.params

    let check= await users.find({email})

    if(!check) return res.send("Need to regiter first")

    let pass=bcrypt.compare(password,check.password)

    let token=jwt.verify({t},secrete,{expiresIn:"1h"})
    
    if(!pass) return res.send("invalid pass")
     
    res.send("Login Successfull")

})



module.exports=router