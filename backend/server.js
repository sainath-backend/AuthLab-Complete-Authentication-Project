import express from "express"
import dotenv from "dotenv"
import connectDB from "./Config/db.js";
dotenv.config();

const app = express();

app.get("/",(req,res)=>{
    res.send("Backend Started");
})
const PORT = process.env.PORT || 8000;
app.listen(PORT,()=>{
    connectDB();
    console.log(`server is running on port ${PORT}`);
})