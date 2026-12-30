import { NextFunction, Request, Response } from "express";
import { auth } from "../configs/firebase.js";
import { prisma } from "../configs/prisma.js";

export const isAuth = async(req:Request, res:Response, next:NextFunction)=>{

    const sessionCookie = req.cookies?.token

    if(!sessionCookie){
        return res.status(400).json({
            success:false,
            message:"Please login first"
        })
    }

    let firebaseUid:string

    try {
        const decodedToken = await auth.verifySessionCookie(sessionCookie,true)

        firebaseUid=decodedToken.uid

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            success:false,
            message:"Invalid or Expired session. Please login again!"
        })
    }

    try {
        const user = await prisma.user.findUnique({
            where:{
                firebaseUid
            },
            select:{
                id:true,
                firebaseUid:true,
                email:true,
                name:true,
                photoUrl:true,
                role:true,
                tripCoins:true
            }
        })

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not Found"
            })
        }
        req.user=user;
        next()
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success:false,
            message:"Failed to authenticate User"
        })

    }
}