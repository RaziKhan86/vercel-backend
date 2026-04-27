import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/db.js'
import cors from 'cors'
import authRouter from './routes/authRoutes.js'
dotenv.config();
connectDb();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRouter)

const PORT = process.env.PORT || 8000;

app.listen(PORT,()=>{
    console.log("Server is runing on ",PORT);
})
