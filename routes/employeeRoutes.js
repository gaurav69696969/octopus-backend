// import express from "express";
// import {
//   createEmployee,
//   getAllEmployees,
//   getEmployeeById,
// } from "../controllers/employeeController.js";

// const router = express.Router();

// // POST → create new employee
// router.post("/", createEmployee);

// // GET → fetch all employees
// router.get("/", getAllEmployees);

// // GET → fetch single employee by _id
// router.get("/:id", getEmployeeById);

// export default router;

import express from "express";
import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import uploadMiddleware from "../middleware/uploadMiddleware.js";
import { cleanBody } from "../middleware/cleanBody.js";

const router = express.Router();

// POST → create new employee
router.post(
  "/",
  uploadMiddleware.single("profileImage"), // handle profile image
  cleanBody, // clean req.body
  createEmployee
);

// GET → fetch all employees
router.get("/", getAllEmployees);

// GET → fetch single employee by _id
router.get("/:id", getEmployeeById);

// PUT → update employee by _id
router.put(
  "/:id",
  uploadMiddleware.single("profileImage"), // handle updated image
  cleanBody, // clean req.body
  updateEmployee
);

// DELETE → delete employee by _id
router.delete("/:id", deleteEmployee);

export default router;
