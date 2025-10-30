import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON requests
app.use(express.json());

app.post("/api/v1/signup",(req,res)=>{
    // Signup logic will go here
})

app.post("/api/v1/signin",(req,res)=>{
    // Signin logic will go here
})

app.post("/api/v1/content",(req,res)=>{
    // Content creation logic will go here
})


