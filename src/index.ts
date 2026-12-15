
import express from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import User from './models/user.js';
import Tag from './models/tag.js';
import Link from './models/link.js';
import Content from './models/content.js';
import auth from './middleware.js';

dotenv.config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI!)


app.post('/api/v1/signup', async (req, res) => {
    const requiredBody = z.object({
        username: z.string().min(2).max(100),
        password: z.string().min(2).max(10),
    })
    const parsedBody = requiredBody.safeParse(req.body);
    if(!parsedBody.success){
        res.json({
            message: "Incorrect Format"
        })
        return
    }
    const username = req.body.username;
    const password = req.body.password;

    const hashedPassword = await bcrypt.hash(password,10);
    await User.create({
        username: username,
        password: hashedPassword
    })
    res.json({
        message: "You are signed up"
    })
});

app.post('/api/v1/signin', async (req,res) =>{
    const username = req.body.username;
    const password = req.body.password;
    const user = await User.findOne({
        username: username
    })
    if(user == null){
        res.json({
            message: "This username is not associated with any account."
        })
        return
    }
    const ismatch = await bcrypt.compare(password,user.password)
    if(ismatch){
        const token = jwt.sign({
            id: user._id
        },process.env.JWT_SECRET!)
        res.send({
            token
        })
    }else{
        res.status(403).json({
            message: "Invalid Credentials"
        })
    }
});

app.post('/api/v1/content', auth, async (req,res) =>{
    const link = req.body.link as string;
    const type = req.body.type as string;
    const title = req.body.title as string;
    const tags = req.body.tags as string[];

    await Content.create({
        link: link,
        type: type,
        title: title,
        tags: tags,
        // @ts-ignore
        userId: req.userId
    })

    res.json({
        message: "Content Created"
    })

});

app.get('/api/v1/content', auth, async (req,res) =>{
    // @ts-ignore
    const userId = req.userId;
    const content = await Content.find({
        userId: userId
    }).populate('userId', 'username');
    res.json({
        content 
    })
});

app.delete('/api/v1/content', auth, async (req,res) => {
    const constentId = req.body.contentId;

    await Content.deleteOne({
        _id: constentId,
        // @ts-ignore
        userId: req.userId
    });

});

app.post('/api/v1/brain/share', (req,res)=>{

});

app.get('/api/v1/brain/:shareLink', (req,res) =>{

});

app.listen(3000)