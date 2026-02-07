
import express, { json } from "express";
import cors from "cors";
require("dotenv").config();
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
connectDB();

app.use(cors());
app.use(json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/admin", adminRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
