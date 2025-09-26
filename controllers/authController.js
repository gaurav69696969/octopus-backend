// const bcrypt = require("bcryptjs");
// const User = require("../models/userModel");
// const generateToken = require("../utils/generateToken");

// // @desc    Register new user
// // @route   POST /api/auth/register
// const registerUser = async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: "User already exists" });

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     const user = await User.create({ name, email, password: hashedPassword });

//     res.status(201).json({
//       _id: user.id,
//       name: user.name,
//       email: user.email,
//       token: generateToken(user.id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // @desc    Login user
// // @route   POST /api/auth/login
// const loginUser = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: "Invalid email or password" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

//     res.json({
//       _id: user.id,
//       name: user.name,
//       email: user.email,
//       token: generateToken(user.id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// module.exports = { registerUser, loginUser };
// import User from "../models/userModel.js";
// import bcrypt from "bcryptjs";
// import generateToken from "../utils/generateToken.js";

// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;


//     const userExists = await User.findOne({ email });
//     if (userExists) return res.status(400).json({ message: "User already exists" });

  
//     const hashedPassword = await bcrypt.hash(password, 10);

  
//     const user = await User.create({ name, email, password: hashedPassword });

//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };


// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;


//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       token: generateToken(user._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' } 
  );
  
  const refreshToken = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' } 
  );
  
  return { accessToken, refreshToken };
};
export const registerUser = async (req, res) => {
  try {
    const { name, firstName, lastName, email, password } = req.body;
    // console.log("Registration request:", req.body);

   
    let fullName = name;
    if (!fullName && firstName && lastName) {
      fullName = `${firstName} ${lastName}`;
    }

 
    if (!fullName || !email || !password) {
      return res.status(400).json({ 
        message: "All fields are required: name, email, and password" 
      });
    }


    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }


    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({ 
      name: fullName, 
      email, 
      password: hashedPassword 
    });

    const { accessToken, refreshToken } = generateTokens(user._id);

  
    user.refreshToken = refreshToken;
    await user.save();

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      accessToken,
      refreshToken,
      message: "Registration successful"
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ 
      message: "Internal server error",
      error: error.message 
    });
  }
};

// Make sure you have this function defined
// const generateTokens = (userId) => {
//   // Your token generation logic here
//   return {
//     accessToken: "your-access-token",
//     refreshToken: "your-refresh-token"
//   };
// };
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const { accessToken, refreshToken } = generateTokens(user._id);

 
    user.refreshToken = refreshToken;
    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token required" });
    }


    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    
   
    const user = await User.findOne({ 
      _id: decoded.id, 
      refreshToken: refreshToken 
    });

    if (!user) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }

  
    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = generateTokens(user._id);

 
    user.refreshToken = newRefreshToken;
    await user.save();

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};


export const logoutUser = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (refreshToken) {
  
      const user = await User.findOne({ refreshToken });
      if (user) {
        user.refreshToken = null;
        await user.save();
      }
    }
    
    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};