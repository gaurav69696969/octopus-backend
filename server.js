import express, { json } from "express";
import { config } from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config(); // Load .env file

// Connect to MongoDB
connectDB();

const app = express();

// Middleware to parse JSON
app.use(json());
app.use(cors())
// Routes
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Server listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
