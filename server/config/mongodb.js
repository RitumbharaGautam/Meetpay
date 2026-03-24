import mongoose, { connect, mongo } from "mongoose";

const connectDB = async() =>{
    mongoose.connection.on('connected', () => console.log("Database connected"))

    await mongoose.connect(`${process.env.MONGODB_URI}/meetpay`)
}

export default connectDB