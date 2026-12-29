import express, { Request, Response } from "express"
import cors from "cors"
import "dotenv/config";
import { connectDB } from "./configs/prisma.js";
import authRouter from "./routes/auth.route.js";
const app = express() 

const PORT = Number(process.env.PORT || 5000);

app.get("/",(req:Request, res:Response)=>{
    res.json({message:"Server is running!"})
})

app.use("/api/auth",authRouter)

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`)
    connectDB()
})