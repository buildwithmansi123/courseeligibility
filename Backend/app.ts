import express from "express";
import cors from "cors";
import authRoutes from "./routes/authroute.js";
import universityRoutes from "./routes/university.route.js";
import courseRoutes from "./routes/course.route.js";

const app = express();

app.use(cors()); 
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/courses", courseRoutes);

export default app;