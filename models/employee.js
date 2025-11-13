// import { Schema, model } from "mongoose";

// const employeeSchema = new Schema(
//   {
//     uniqueId: { type: String, required: true, unique: true },
//     firstName: { type: String, required: true },
//     middleName: { type: String },
//     lastName: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     phone: { type: String, required: true },
//     dob: { type: Date },
//     gender: {
//       type: String,
//       enum: ["male", "female", "other"],
//       required: true,
//       lowercase: true,
//     },

//     // Employment details
//     dateOfJoining: { type: Date },
//     designation: { type: String },
//     experienceYears: { type: Number, default: 0 },
//     currentSalary: { type: Number, default: 0 },
//     highestQualification: { type: String },
//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//       lowercase: true,
//     },

//     // Contact information
//     state: { type: String },
//     city: { type: String },
//     currentAddress: { type: String },
//     permanentAddress: { type: String },
//     emergencyContactName: { type: String },
//     emergencyContactNumber: { type: String },

//     // Bank details
//     accountHolderName: { type: String },
//     bankName: { type: String },
//     accountNumber: { type: String },
//     ifscCode: { type: String },

//     notes: { type: String },
//   },
//   { timestamps: true }
// );

// export default model("Employee", employeeSchema);




// import { Schema, model } from "mongoose";

// const employeeSchema = new Schema(
//   {
//     firstName: { type: String, required: true },
//     middleName: { type: String },
//     lastName: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     phone: { type: String, required: true },
//     dob: { type: Date },
//     gender: {
//       type: String,
//       enum: ["male", "female", "other"],
//       required: true,
//       lowercase: true,
//     },

//     // Employment details
//     dateOfJoining: { type: Date },
//     designation: { type: String },
//     experienceYears: { type: Number, default: 0 },
//     currentSalary: { type: Number, default: 0 },
//     highestQualification: { type: String },
//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//       lowercase: true,
//     },

//     // Contact information
//     state: { type: String },
//     city: { type: String },
//     currentAddress: { type: String },
//     permanentAddress: { type: String },
//     emergencyContactName: { type: String },
//     emergencyContactNumber: { type: String },

//     // Bank details
//     accountHolderName: { type: String },
//     bankName: { type: String },
//     accountNumber: { type: String },
//     ifscCode: { type: String },

//     // Profile picture
//     profileImage: {
//       filename: { type: String },
//       originalName: { type: String },
//       mimetype: { type: String },
//       size: { type: Number },
//       url: { type: String }
//     },

//     notes: { type: String },
//   },
//   { timestamps: true }
// );

// export default model("Employee", employeeSchema);






import { Schema, model } from "mongoose";
const employeeSchema = new Schema(
  {
    firstName: { type: String, required: true },
    middleName: { type: String },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    dob: { type: Date },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
      lowercase: true,
    },

    // Employment details
    dateOfJoining: { type: Date },
    designation: { type: String },
    experienceYears: { type: Number, default: 0 },
    currentSalary: { type: Number, default: 0 },
    highestQualification: { type: String },
    technologies: { type: [String], default: [] }, // Added technologies field
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
      lowercase: true,
    },

    // Contact information
    state: { type: String },
    city: { type: String },
    currentAddress: { type: String },
    permanentAddress: { type: String },
    emergencyContactName: { type: String },
    emergencyContactNumber: { type: String },

    // Bank details
    accountHolderName: { type: String },
    bankName: { type: String },
    accountNumber: { type: String },
    ifscCode: { type: String },

    // Profile picture
    profileImage: {
      filename: { type: String },
      originalName: { type: String },
      mimetype: { type: String },
      size: { type: Number },
      url: { type: String }
    },

    notes: { type: String },
  },
  { timestamps: true }
);

export default model("Employee", employeeSchema);