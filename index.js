const express=require("express")
const mongoose=require("mongoose")
const users=require("./models/user")
const vehicles=require("./models/vehicle")
const nodeMailer=require("nodemailer")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")
let userRoutes=require("./Routes/userRoutes")
let bookingRoutes=require("./Routes/BookingRoute")

const app=express()
app.use(express.json())

// //Db
mongoose.connect("mongodb://localhost:27017/Vehicle-App")
.then(()=>console.log("Connected to db"))


//users
app.use("/user",userRoutes)


//booking

app.use("/book",bookingRoutes)


// server 
app.listen(3000,()=>{
    console.log("server started on port 3000")
})