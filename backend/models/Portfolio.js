import mongoose from "mongoose"

const portfolioSchema = new mongoose.Schema({
    name: String,
    email: String,
    text: String,
})

export default mongoose.model("Portfolio", portfolioSchema)