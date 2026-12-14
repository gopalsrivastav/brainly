import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import express from 'express';
dotenv.config();

function auth(
    req:express.Request,
    res:express.Response,
    next:express.NextFunction
){
    try{
        const token = req.headers.token as string;
        if(!token){
            return res.status(403).json({
                message: "No Token Provided"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);

        if(decoded){
            //@ts-ignore
            req.userId = decoded.id;
            next();
        }else{
            return res.status(403).json({
                message: "Invalid Token"
            })
       }
    }catch(err){
        return res.status(403).json({
            message: "Invalid Token"
        })
    }
}

export default auth;
