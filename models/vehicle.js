const express=require("express")
const moongose=require("mongoose")


let vehicleSchema=new moongose.Schema({
    userId:{type:moongose.Schema.ObjectId,ref:"Users"},
    vehicleModel:{type:String,required:true},
    serviceType:{type:String,required:true,enum:["basic","premium","full"]},
    bookingDate:{type:Date,required:true},
    cost:Number,
    status:{type:String,enum:["booked","compleated"]},
    createdAt:{Date,default:Date}
})


let vehicle=moongose.model("Vehicles",vehicleSchema)


module.exports=vehicle