import mongoose from "mongoose";
const connectDB = async () => {
    mongoose.connection.on("connected", () => {
        console.log("connected")
    })
    try {
       await mongoose.connect(`${process.env.MONGO_URI}/portfolio-manisha`)
    } catch (err) {
        console.error("MongoDB connection error:", err)
    }
}
export default connectDB