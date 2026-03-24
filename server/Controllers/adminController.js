import validator from "validator"
import bcrypt from 'bcrypt'
import {v2 as cloudinary} from "cloudinary"
import CompanionModel from "../Models/CompanionModel.js" 
import jwt from 'jsonwebtoken'
import companionModel from "../Models/CompanionModel.js"
import bookingModel from "../Models/BookingModel.js"
import userModel from "../Models/UserModel.js"

//api for adding doctor
const addCompanion = async (req, res) => {
    try{

        const {name, email, password, category, age, about, charges, city} = req.body
        const imageFile = req.file;

        //checking for all data to add companion
        if(!name || !email || !password || !category || !age || !about || !charges || !city){
            return res.json({success:false, message:"Missing Details"})       
        }
        //validating email format
        if(!validator.isEmail(email)){
            return res.json({success:false, message:"Please enter a valid email"})
        }
        //validating strong password
        if(password.length < 8){
            return res.json({success:false, message:"Please enter a strong password"})
        }
        //hashing companion password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        //upload image to cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type:"image"})
        const imageUrl = imageUpload.secure_url

        const compData = {
            name,
            email,
            image:imageUrl,
            password:hashedPassword,
            category,
            age,
            about,
            charges,
            city,
            date:Date.now()
        }

        const newCompanion = new CompanionModel(compData)
        await newCompanion.save()

        res.json({success:true,message:"Companion Added!"})

    }
    catch(error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}
//api for admin login
const loginAdmin = async (req, res) =>{
    try{
        const {email, password} = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){

            const token = jwt.sign(email+password, process.env.JWT_SECRET)
            res.json({success:true, token})

        }else{
            res.json({success:false, message:"Invalid credentials"})
        }
    }
    catch(error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// Api to get all companion list for admin panel
const allCompanions = async (req, res) =>{
    try{

        const companions = await companionModel.find({}).select('-password')
        res.json({success:true, companions})

    } catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//api to get all bookings list 
const bookingsAdmin = async (req, res) => {

    try{
        const bookings = await bookingModel.find({})
        res.json({success: true, bookings})
    } catch(error){
        console.log(error)
        res.json({success:false, message:error.message})
    }
    
}

//Api for booking cancellation
const bookingCancel = async(req, res) => {
    try{

        const {bookingId} = req.body
        const bookingData = await bookingModel.findById(bookingId)

         if (!bookingData) {
            return res.json({ success:false, message:"Booking not found" })
        }

        await bookingModel.findByIdAndUpdate(bookingId, {cancelled: true})

        //making the slot available again once the user cancelled the booked slot
        const {companionId, slotDate, slotTime} = bookingData
        const companionData = await companionModel.findById(companionId)
        let slots_booked = companionData.slots_booked
        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)
        await companionModel.findByIdAndUpdate(companionId, {slots_booked})
        res.json({success:true, message: "Booking Cancelled"})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//Api to get dashboard datafor admin panel

const adminDashboard = async(req,res) =>{

    try{

        const companions = await companionModel.find({})
        const users = await userModel.find({})
        const bookings = await bookingModel.find({})

        const dashData= {
            companions: companions.length,
            bookings: bookings.length,
            users: users.length,
            latestBookings: bookings.reverse().slice(0,5)
        }

        res.json({success: true, dashData})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }

}


export {addCompanion, loginAdmin, allCompanions, bookingsAdmin, bookingCancel, adminDashboard}