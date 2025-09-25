// // import Employee from "../models/employee.js";

// // // Create new employee
// // export async function createEmployee(req, res) {
// //   try {
// //     const {
// //       uniqueId,
// //       firstName,
// //       middleName,
// //       lastName,
// //       email,
// //       phone,
// //       dob,
// //       gender,
// //       dateOfJoining,
// //       designation,
// //       experienceYears,
// //       currentSalary,
// //       highestQualification,
// //       status,
// //       state,
// //       city,
// //       currentAddress,
// //       permanentAddress,
// //       emergencyContactName,
// //       emergencyContactNumber,
// //       accountHolderName,
// //       bankName,
// //       accountNumber,
// //       ifscCode,
// //       notes,
// //     } = req.body;

// //     // Create employee
// //     const employee = new Employee({
// //       uniqueId,
// //       firstName,
// //       middleName,
// //       lastName,
// //       email,
// //       phone,
// //       dob,
// //       gender,
// //       dateOfJoining,
// //       designation,
// //       experienceYears,
// //       currentSalary,
// //       highestQualification,
// //       status,
// //       state,
// //       city,
// //       currentAddress,
// //       permanentAddress,
// //       emergencyContactName,
// //       emergencyContactNumber,
// //       accountHolderName,
// //       bankName,
// //       accountNumber,
// //       ifscCode,
// //       notes,
// //     });

// //     await employee.save();
// //     res.status(201).json({ message: "Employee created successfully", employee });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server error", error: error.message });
// //   }
// // }

// import Employee from "../models/employee.js";

// // Create new employee
// export async function createEmployee(req, res) {
//   try {
//     const {
//       uniqueId,
//       firstName,
//       middleName,
//       lastName,
//       email,
//       phone,
//       dob,
//       gender,
//       dateOfJoining,
//       designation,
//       experienceYears,
//       currentSalary,
//       highestQualification,
//       status,
//       state,
//       city,
//       currentAddress,
//       permanentAddress,
//       emergencyContactName,
//       emergencyContactNumber,
//       accountHolderName,
//       bankName,
//       accountNumber,
//       ifscCode,
//       notes,
//     } = req.body;

//     const employee = new Employee({
//       uniqueId,
//       firstName,
//       middleName,
//       lastName,
//       email,
//       phone,
//       dob,
//       gender,
//       dateOfJoining,
//       designation,
//       experienceYears,
//       currentSalary,
//       highestQualification,
//       status,
//       state,
//       city,
//       currentAddress,
//       permanentAddress,
//       emergencyContactName,
//       emergencyContactNumber,
//       accountHolderName,
//       bankName,
//       accountNumber,
//       ifscCode,
//       notes,
//     });

//     await employee.save();
//     res.status(201).json({ message: "Employee created successfully", employee });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }

// // Get all employees
// export async function getAllEmployees(req, res) {
//   try {
//     const employees = await Employee.find(); // fetch all employees
//     res.status(200).json(employees);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }

// // Get single employee by _id
// export async function getEmployeeById(req, res) {
//   try {
//     const { id } = req.params;
//     const employee = await Employee.findById(id);

//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     res.status(200).json(employee);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }






import Employee from "../models/employee.js";

// Create new employee
export async function createEmployee(req, res) {
  try {
    const {
      uniqueId,
      firstName,
      middleName,
      lastName,
      email,
      phone,
      dob,
      gender,
      dateOfJoining,
      designation,
      experienceYears,
      currentSalary,
      highestQualification,
      status,
      state,
      city,
      currentAddress,
      permanentAddress,
      emergencyContactName,
      emergencyContactNumber,
      accountHolderName,
      bankName,
      accountNumber,
      ifscCode,
      notes,
      technologies // Add technologies field
    } = req.body;

    const employee = new Employee({
      uniqueId,
      firstName,
      middleName,
      lastName,
      email,
      phone,
      dob,
      gender,
      dateOfJoining,
      designation,
      experienceYears,
      currentSalary,
      highestQualification,
      status,
      state,
      city,
      currentAddress,
      permanentAddress,
      emergencyContactName,
      emergencyContactNumber,
      accountHolderName,
      bankName,
      accountNumber,
      ifscCode,
      notes,
      technologies
    });

    await employee.save();
    res.status(201).json({ message: "Employee created successfully", employee });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Get all employees
export async function getAllEmployees(req, res) {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Get single employee by _id
export async function getEmployeeById(req, res) {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Update employee by _id
export async function updateEmployee(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const employee = await Employee.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee updated successfully", employee });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Delete employee by _id
export async function deleteEmployee(req, res) {
  try {
    const { id } = req.params;
    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}