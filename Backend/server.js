import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import chatapi from "./routs/chat.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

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

// app.post("/chat", async (req, res) => {
//     try {

//         const response = await fetch(
//             "https://api.groq.com/openai/v1/chat/completions",
//             {
//                 method: "POST",
//                 headers: {
//                     "Authorization": `Bearer ${API_KEY}`,
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     model: "llama-3.3-70b-versatile",
//                     messages: [
//                         {
//                             role: "user",
//                             content: req.body.message
//                         }
//                     ]
//                 })
//             }
//         );

//         if (!response.ok) {
//             throw new Error("Groq API Error");
//         }

//         const data = await response.json();

//         res.json({
//             reply: data.choices[0].message.content
//         });

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({
//             error: "Something went wrong"
//         });
//     }
// });

