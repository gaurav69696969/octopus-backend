// import express from "express";
// import { registerUser, loginUser } from "../controllers/authCantroller";

// const router = express.Router();


// router.post("/register", registerUser);
// import { Router } from "express";
// import { registerUser, loginUser } from "../controllers/authController.js";

// const router = Router();

// router.post("/register", registerUser);
// router.post("/login", loginUser);

// export default router;

import { Router } from "express";
import { registerUser, loginUser, refreshToken, logoutUser } from "../controllers/authController.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshToken);
router.post("/logout", logoutUser);

export default router;
