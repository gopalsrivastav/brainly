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
        const token: string = req.headers.token as string;
        if(!token){
            return res.status(403).json({
                message: "No Token Provided"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);

        if(
            typeof decoded === 'object' && 
            decoded !== null &&
            typeof decoded.id === 'string'
        ){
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