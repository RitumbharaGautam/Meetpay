import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../Models/UserModel.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import companionModel from '../Models/CompanionModel.js'
import bookingModel from '../Models/BookingModel.js'
import razorpay from 'razorpay'
//api to register user
const registerUser = async (req, res) =>{
    
    try{

        const {name, email, password} =req.body

        if(!name || !email || !password){
            return res.json({success:false, message:"Missing Details"})
        }

        if(!validator.isEmail(email)){
            return res.json({success:false, message:"enter a valid email"})
        }

        if(password.length < 8){
            return res.json({success:false, message:"enter a strong password"})
        }
        //hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            email, 
            password: hashedPassword
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()
        const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)

        res.json({success:true,token})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }

}

//api formuser login

const loginUser = async (req, res) => {

    try{

        const {email, password} = req.body
        const user = await userModel.findOne({email})

        if(!user){
            return res.json({success:false, message:"User does not exist"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(isMatch){
            const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)
            res.json({success:true, token})
        } else{
            res.json({success:false, message:"Invalid credentials"})
        }

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }

}

//api to get user profile data
const getProfile = async(req, res) =>{
    try{

        const userId = req.userId
        const userData = await userModel.findById(userId).select('-password')
        res.json({success:true, userData})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//api to update user profile
const updateProfile = async(req, res)=>{
    try{

        const { name, phone, address, gender, age } = req.body
        const userId = req.userId
        const imageFile = req.file

        if(!name || !phone || !gender || !age){
            return res.json({success: false, message:"Data Missing"})
        } 
        await userModel.findByIdAndUpdate(userId, {name, phone, address:JSON.parse(address), age:Number(age), gender})
        if(imageFile){
            //upload image to cloudinary
            const imageUpload =  await cloudinary.uploader.upload(imageFile.path, {resource_type: 'image'})
            const imageURL = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId, {image:imageURL})
        }

        res.json({success:true, message:"Profile Updated"})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}
// api to book companion
const booking  = async(req, res) => {
    try{

        const { companionId, slotDate, slotTime } = req.body
        const userId = req.userId

        const companionData = await companionModel.findById(companionId).select('-password')

        if(!companionData.available){
            return res.json({success:false, message: 'Companion not available'})
        }

        let slots_booked  = companionData.slots_booked || {}
        //checking for slot availability
        if(slots_booked[slotDate]){
            if(slots_booked[slotDate].includes(slotTime)){
                return res.json({success:false, message: 'Slot not available'})
            } else {
                slots_booked[slotDate].push(slotTime) 
            }
        } else {
            slots_booked[slotDate] = [slotTime]
        }

        const userData = await userModel.findById(userId).select('-password')
        delete companionData.slots_booked

        const bookingData = {
            userId,
            companionId,
            userData,
            companionData,
            amount:companionData.charges,
            slotTime,
            slotDate,
            date: new Date()
        }
        const newBooking = new bookingModel(bookingData)
        await newBooking.save()

        //save new slots data in companion data
        await companionModel.findByIdAndUpdate(companionId, { $set: { slots_booked } })
        res.json({success:true, message:'Companion Booked'})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//api to get bookings for frontend (mybookings page) that user made
const listBooking = async(req,res) => {
    try{

        const userId = req.userId 

        const bookings = await bookingModel.find({ userId })

        res.json({success:true, bookings})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

//api to cancel booking
const cancelBooking = async(req, res) => {
    try{

        const {bookingId} = req.body
        const userId = req.userId
        const bookingData = await bookingModel.findById(bookingId)

         if (!bookingData) {
            return res.json({ success:false, message:"Booking not found" })
        }
        //verify booking user
        if(bookingData.userId.toString() !== userId){
            return res.json({succss: false, message:"Unauthorized action"})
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

const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

//Api to make payment of bookings using razorpay
const paymentRazorpay = async(req,res) => {

    try{

    const {bookingId} = req.body
    const bookingData = await bookingModel.findById(bookingId)
    if(!bookingData || bookingData.cancelled){
        return res.json({success:false, message:"Booking cancelled or not found"})
    }

    //creating options for razorpay payment
    const option = {
        amount: bookingData.amount * 100,
        currency: process.env.CURRENCY,
        receipt: bookingId,
    }

    //creation of an order
    const order = await razorpayInstance.orders.create(option)

    res.json({success:true, order})

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }

}

//api to verify payment of razorpay
const verifyRazorpay = async(req, res) => {
    try{

        const {razorpay_order_id} = req.body
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)

        if(orderInfo.status === 'paid'){

            await bookingModel.findByIdAndUpdate(orderInfo.receipt, {payment: true})
            res.json({success: true, message:"Payment Successful"})
        } else {
            res.json({success:false, message:"Payment Failed"})
        }

    } catch(error){
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

export {registerUser, loginUser, getProfile, updateProfile, booking, listBooking, cancelBooking, paymentRazorpay, verifyRazorpay} 