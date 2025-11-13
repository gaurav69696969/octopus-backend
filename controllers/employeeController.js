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
//       technologies // Add technologies field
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
//       technologies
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
//     const employees = await Employee.find();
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

// // Update employee by _id
// export async function updateEmployee(req, res) {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;

//     const employee = await Employee.findByIdAndUpdate(
//       id,
//       updateData,
//       { new: true, runValidators: true }
//     );

//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     res.status(200).json({ message: "Employee updated successfully", employee });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }

// // Delete employee by _id
// export async function deleteEmployee(req, res) {
//   try {
//     const { id } = req.params;
//     const employee = await Employee.findByIdAndDelete(id);

//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     res.status(200).json({ message: "Employee deleted successfully" });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }

import Employee from "../models/employee.js";

export async function createEmployee(req, res) {
  try {
    // Check if req.body exists and has data
    console.log(JSON.stringify(req.body), "checkthebdodd");
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body is empty or invalid",
      });
    }

    // Log the incoming request for debugging
    console.log("Request body:", req.body);
    console.log("Uploaded file:", req.file);

    // Destructure with proper field names that match frontend
    const {
      firstName,
      middleName,
      lastName,
      email,
      phone, // Note: frontend sends "phone", not "phoneNumber"
      dob, // Note: frontend sends "dob", not "dateOfBirth"
      gender,
      dateOfJoining,
      designation,
      experienceYears, // Note: frontend sends "experienceYears", not "totalExperience"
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
      notes, // Note: frontend sends "notes", not "note"
      technologies,
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        success: false,
        message: "First name, last name, and email are required fields",
      });
    }

    // Handle profile image path
    let profileImage = "";
    if (req.file) {
      profileImage = `/uploads/${req.file.filename}`;
    }

    // Parse technologies if it's a string
    let technologiesArray = [];
    if (technologies) {
      try {
        technologiesArray =
          typeof technologies === "string"
            ? JSON.parse(technologies)
            : technologies;
      } catch (parseError) {
        console.error("Error parsing technologies:", parseError);
        technologiesArray = [];
      }
    }

    // Create employee object with proper field mapping
    const employeeData = {
      firstName: firstName?.trim() || "",
      middleName: middleName?.trim() || "",
      lastName: lastName?.trim() || "",
      email: email?.trim().toLowerCase() || "",
      phone: phone?.trim() || "",
      dob: dob || "",
      gender: gender || "",
      dateOfJoining: dateOfJoining || "",
      designation: designation?.trim() || "",
      experienceYears: parseInt(experienceYears) || 0,
      currentSalary: parseInt(currentSalary) || 0,
      highestQualification: highestQualification?.trim() || "",
      technologies: technologiesArray,
      status: status || "Active",
      state: state?.trim() || "",
      city: city?.trim() || "",
      currentAddress: currentAddress?.trim() || "",
      permanentAddress: permanentAddress?.trim() || "",
      emergencyContactName: emergencyContactName?.trim() || "",
      emergencyContactNumber: emergencyContactNumber?.trim() || "",
      accountHolderName: accountHolderName?.trim() || "",
      bankName: bankName?.trim() || "",
      accountNumber: accountNumber?.trim() || "",
      ifscCode: ifscCode?.trim() || "",
      notes: notes?.trim() || "",
      profileImage: profileImage,
    };

    // Create and save employee
    const employee = new Employee(employeeData);
    await employee.save();

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      employee,
    });
  } catch (error) {
    console.error("Error creating employee:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
}

// ... rest of your controller functions remain the same
export async function getAllEmployees(req, res) {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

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

export async function updateEmployee(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const employee = await Employee.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res
      .status(200)
      .json({ message: "Employee updated successfully", employee });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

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
