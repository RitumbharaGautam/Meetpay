import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './Routes/adminRoute.js'
import companionRouter from './Routes/companionRoute.js'
import userRouter from './Routes/userRoute.js'

//app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

//middlewears
app.use(express.json())
app.use(cors())

//api endpoints
app.use('/api/admin', adminRouter)
//localhost:4000/api/admin
app.use('/api/companion', companionRouter)
app.use('/api/user', userRouter)

app.get('/', (req,res)=>{
    res.send('api working')
})

app.listen(port, ()=> console.log("server started", port))