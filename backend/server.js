import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoutes.js"

// app config
const app =express()
const port=4000

// connect database
connectDB();


//middleware
app.use(express.json())
app.use(cors())
app.get("/",(req,res)=>{
    res.send("API working")

})

// Api endpoint
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))


app.listen(port,()=>{
    console.log(`Server started on http://localhost:${port}`)
})
// mongodb+srv://Nimorl:333444@cluster0.6ruyoph.mongodb.net/?

