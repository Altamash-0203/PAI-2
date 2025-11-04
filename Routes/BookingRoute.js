const express=require("express")
const mongoose=require("mongoose")
const users=require("./models/user")
const vehicles=require("./models/vehicle")
const nodeMailer=require("nodemailer")
const jwt=require("jsonwebtoken")
const bcrypt=require("bcryptjs")



const router=express.Router()


//book service
router.post("/book",async(req,res)=>{
    const {serviceType,bookingDate,cost,gmail}=req.body

    let transport=nodeMailer.createTransport({
        service:"gmail",
        auth:{user:process.env.GOOGLE_APP_GMAIL,pass:process.env.GOOGLE_APP_PASS}

    })

    transport.sendMail({
        from:process.env.GOOGLE_APP_GMAIL,
        to:gmail,
        subject:"Vechile Service regitartion",
        body:<div><h3>AutoCare Service Center</h3>
<p>Your vehicle service has been successfully booked!</p>
<p><strong>Booking ID:</strong> {{serviceId}}</p>
:bulb: Replace {{serviceId}} with the actual booking ID from your backend before sending the email.
</div>

    })
})



//status update

router.patch("/upadate-status/:id",async(req,res)=>{
    let id=req.params

     let v=await vehicles.findById(id)

     if(!v) return res.send("invalid detail")
    
    v.status="complated"
    v.save()

    res.send("update successfull")
})

