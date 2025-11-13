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








// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// import cors from "cors";
// dotenv.config(); 
// import employeeRoutes from "./routes/employeeRoutes.js";

// dotenv.config();
// connectDB();
// const app = express();
// app.use(cors())

// app.use(
//   cors({
//     origin: "http://localhost:8080",  
//     credentials: true,               
//   })
// );


// app.use(express.json());

// app.use("/api/auth", authRoutes);
// app.use("/api/employees", employeeRoutes);

// app.get("/", (_req, res) => {
//   res.send("API is running...");
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });




import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config(); 
import employeeRoutes from "./routes/employeeRoutes.js";
import emailRoutes from "./routes/emailRoutes.js";

dotenv.config();
connectDB();
const app = express();

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({
  origin: "http://localhost:8080",  
  credentials: true,               
}));

app.use(express.json());

// Serve static files from uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/email", emailRoutes);

app.get("/", (_req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});