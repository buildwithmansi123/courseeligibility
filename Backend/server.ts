import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import router from './routes/authroute.js';
import loginController from './Controller/Login.controller.js';


const app = express();
const port = process.env.PORT || 4000;

const startServer = async () => {
    await connectDB();

    const allowedOrigin = ["http://localhost:5175"];

    app.use(cors({ origin: allowedOrigin, credentials: true }));
    app.use(cookieParser());
    app.use(express.json());

    app.use("/api/courses", router);
    app.use("/api/universities", loginController);
   app.use("/api/auth", router);

    app.get("/", (req, res) => res.send("API is working"));

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
};

startServer();
