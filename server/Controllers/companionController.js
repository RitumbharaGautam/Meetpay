import companionModel from "../Models/CompanionModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import bookingModel from "../Models/BookingModel.js"

const changeAvailablity = async(req, res) => {
try{
    const {compId} = req.body
    const compData = await companionModel.findById(compId)
    await companionModel.findByIdAndUpdate(compId,{available: !compData.available})
    res.json({success:true, message:'Availability Changed'})
}catch(error){
     console.log(error)
     res.json({success:false,message:error.message})
}
}

const companionList = async(req,res) => {
    try{
        const companions = await companionModel.find({}).select(['-password', '-email'])
        res.json({success:true, companions})
    } catch(error){
        console.log(error);
        res.json({success:false,message:error.message})        
    }
}

//api for companion login
const loginCompanion = async(req, res) => {
    try{

        const {email, password} = req.body
        const companion = await companionModel.findOne({email})

        if(!companion){
            return res.json({success:false, message:'Invalid Credentials'})
        } 

        const isMatch = await bcrypt.compare(password, companion.password) 
        if(isMatch){
            const token = jwt.sign({id:companion._id}, process.env.JWT_SECRET)
            res.json({success:true, token})
        } else {
            res.json({success:false, message:'Invalid Credentials'})
        }

    } catch(error){
        console.log(error);
        res.json({success:false,message:error.message})        
    }
}
 
//api to get companion bookings for companion panel
const bookingsCompanion = async (req, res) => {
    try {
        const compId = req.compId;
        const bookings = await bookingModel.find({ companionId: compId });
        res.json({ success: true, bookings });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//api to mark booking completed for companion panel
const bookingComplete = async(req, res) => {
    try{

        const {compId, bookingId} = req.body
        const bookingData = await bookingModel.findById(bookingId)

        if(bookingData && bookingData.compId === compId){
            await bookingModel.findByIdAndUpdate(bookingId, {isCompleted: true})
            return res.json({success: true, message:'Booking Completed'})
        } else {
            return res.json({success: false, message:'Mark Failed'})
        }

    } catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//api to cancel booking for companion panel
const bookingCancel = async(req, res) => {
    try{

        const {compId, bookingId} = req.body
        const bookingData = await bookingModel.findById(bookingId)

        if(bookingData && bookingData.compId === compId){
            await bookingModel.findByIdAndUpdate(bookingId, {cancelled: true})
            return res.json({success: true, message:'Booking Cancelled'})
        } else {
            return res.json({success: false, message:'Cancellation Failed'})
        }

    } catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//api to get dashboard data for companion panel
const companionDashboard = async (req, res) =>{
    try{

        const compId = req.compId
        const bookings = await bookingModel.find({companionId: compId})
        let earnings = 0;
        bookings.map((item)=>{
            if(item.isCompleted || item.payment){
                earnings += item.amount
            }
        })

        let users = []

        bookings.map((item)=>{
            if(!users.includes(item.userId))
                users.push(item.userId)
        })

        const dashData = {
            earnings,
            bookings: bookings.length,
            users: users.length,
            latestBookings: bookings.reverse().slice(0, 5) 
        }
        res.json({success: true, dashData})

    } catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    } 
}

//api to get companion profile for companion panel
const companionProfile = async(req, res) =>{
    try{

        const compId = req.compId
        const profileData = await companionModel.findById(compId).select('-password')
        res.json({success:true, profileData})

    } catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    } 
}

//api to update companion profile data from companion panel
const updateCompanionProfile = async(req, res) =>{
    try{

        const compId = req.compId
        const {city, charges, available} = req.body

        await companionModel.findByIdAndUpdate(compId, {city, charges, available})
        res.json({success: true, message: 'Profile Updated'})

    } catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}


export {changeAvailablity, companionList, loginCompanion, bookingsCompanion, bookingCancel, 
    bookingComplete, companionDashboard, companionProfile, updateCompanionProfile}