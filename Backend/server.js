import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import chatapi from "./routs/chat.js";
import authRoutes from "./routs/authRoutes.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api",chatapi);


app.listen(8080, () => {
    console.log("Server running on port 8080");
    connectDB();
});

const API_KEY = process.env.GROQ_API_KEY;

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to Database");
    }catch(err){
        console.log(`somthing went wrong: ${err}`);
    }
}

