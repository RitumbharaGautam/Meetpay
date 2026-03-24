import express from 'express'
import { registerUser, loginUser, getProfile, updateProfile, booking, listBooking, cancelBooking, paymentRazorpay, verifyRazorpay} from '../Controllers/userController.js'
import authUser from '../Middlewares/authUser.js'
import upload from '../Middlewares/multer.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)

userRouter.get('/get-profile', authUser, getProfile)
userRouter.post('/update-profile', upload.single('image'), authUser, updateProfile)
userRouter.post('/book-companion', authUser, booking)
userRouter.get('/bookings', authUser, listBooking)
userRouter.post('/cancel-booking', authUser, cancelBooking)
userRouter.post('/payment-razorpay', authUser, paymentRazorpay)
userRouter.post('/verifyRazorpay', authUser, verifyRazorpay)

export default userRouter