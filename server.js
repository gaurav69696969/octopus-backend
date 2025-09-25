// import express, { json } from "express";
// import { config } from "dotenv";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";
// import dotenv from "dotenv";
// dotenv.config(); // Load .env file

// // Connect to MongoDB
// connectDB();

// const app = express();

// // Middleware to parse JSON
// app.use(json());

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/employees", require("./routes/employeeRoutes.js"));
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Server listen
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(` Server running on http://localhost:${PORT}`);
// });
import express from "express";
import dotenv from "dotenv";
import cors from "cors";              // ✅ import cors
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// ✅ Enable CORS for your frontend
app.use(
  cors({
    origin: "http://localhost:8080",  // frontend URL
    credentials: true,                // allow cookies / auth headers
  })
);

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

app.get("/", (_req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
