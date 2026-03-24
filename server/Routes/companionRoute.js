import express from 'express';
import { companionList, loginCompanion, bookingsCompanion, bookingCancel, bookingComplete, companionDashboard, companionProfile, updateCompanionProfile} from '../Controllers/companionController.js';
import authCompanion from '../Middlewares/authCompanion.js';

const companionRouter = express.Router()

companionRouter.get('/list', companionList)
companionRouter.post('/login', loginCompanion)
companionRouter.get('/bookings', authCompanion, bookingsCompanion)
companionRouter.post('/complete-booking', authCompanion, bookingComplete)
companionRouter.post('/cancel-booking', authCompanion, bookingCancel)
companionRouter.get('/dashboard', authCompanion, companionDashboard)
companionRouter.get('/profile', authCompanion, companionProfile)
companionRouter.post('/update-profile', authCompanion, updateCompanionProfile)

export default companionRouter