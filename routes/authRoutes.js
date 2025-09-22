// import express from "express";
// import { registerUser, loginUser } from "../controllers/authCantroller";

// const router = express.Router();


// router.post("/register", registerUser);
// router.post("/login", loginUser);

// export default router;
import { Router } from "express";
import { registerUser, loginUser } from "../controllers/authCantroller.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
