import express, { Request, Response } from "express"
import cors from "cors"
import "dotenv/config";
import { connectDB } from "./configs/prisma.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser"
const app = express() 

app.use(
    cors(
        {
            origin:process.env.CLIENT_URL,
            credentials:true
        }
    )
)

// global middleware to parse data
app.use(express.json())
app.use(cookieParser())

const PORT = Number(process.env.PORT || 5000);

app.get("/",(req:Request, res:Response)=>{
    res.json({message:"Server is running!"})
})

app.use("/api/auth",authRouter)

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`)
    connectDB()
})