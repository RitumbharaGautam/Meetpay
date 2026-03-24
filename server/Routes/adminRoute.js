import express from 'express'
import {addCompanion, loginAdmin, allCompanions, bookingsAdmin, bookingCancel, adminDashboard} from '../Controllers/adminController.js'
import upload from '../Middlewares/multer.js'
import authAdmin from '../Middlewares/authAdmin.js'
import { changeAvailablity } from '../Controllers/companionController.js'

const adminRouter = express.Router()

adminRouter.post('/add-Companion', authAdmin, upload.single('image'),addCompanion)
adminRouter.post('/login', loginAdmin)
adminRouter.post('/companion-lists', authAdmin, allCompanions)
adminRouter.post('/change-availability', authAdmin, changeAvailablity)
adminRouter.get('/bookings', authAdmin, bookingsAdmin)
adminRouter.post('/cancel-booking', authAdmin, bookingCancel)
adminRouter.get('/dashboard', authAdmin, adminDashboard)

export default adminRouter