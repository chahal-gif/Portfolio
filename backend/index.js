import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDB from "./config/db.js"
import Portfolio from "./models/Portfolio.js" // create this, see below

const app = express()
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

connectDB() // <-- this was missing entirely

app.post("/", async (req, res) => {
    try {
        const { name, email, text } = req.body
        const saved = await Portfolio.create({ name, email, text })
        const result = await Portfolio.find()
        res.send(result)
        console.log(result)
    } catch (err) {
        console.error(err)
        res.status(500).send({ error: err.message })
    }
})
console.log("URI:", process.env.MONGO_URI)

app.listen(1100, () => {
    console.log("server is running")
})