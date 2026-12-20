
const mongoose = require("mongoose");

// Define the structure of an internship record
const internshipSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },

        applicationDate: {
            type: Date,
            default: Date.now
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },

        interviewDate: {
            type: Date,
            default: null
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

// Create and export the model
const Internship = mongoose.model("Internship", internshipSchema);

module.exports = Internship;
