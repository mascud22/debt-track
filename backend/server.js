import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/connectDB.js";
import router from "./routes/debtRoutes.js";
import authRouter from "./routes/authRoutes.js";
import { authMiddleware } from "./midleware/authMiddleware.js";
dotenv.config();
// here this we creating app express is important
const app = express();
// in here also cors it what we contacts together frontend and backend
app.use(cors());
// this is middleware that make every data json format
app.use(express.json());
// in here is simple where we handle routes { routes }
app.use("/debt", authMiddleware, router);
app.use("/auth", authRouter)
// here is the function that connects our mongodb { DataBase }
connectDB();
// this is our PORT but you can store in .env
const PORT = process.env.PORT
// so this listens our server and tells server this port http://localhost:${PORT} is running on server
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
