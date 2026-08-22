const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
    },

    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [2, "Job title must be at least 2 characters"],
    },

    status: {
      type: String,
      enum: {
        values: ["Applied", "Interview", "Selected", "Rejected"],
        message: "Invalid application status",
      },
      default: "Applied",
    },

    location: {
      type: String,
      trim: true,
    },

    jobUrl: {
      type: String,
      trim: true,
    },

    salary: {
      type: String,
      trim: true,
    },

    applicationDate: {
      type: Date,
      default: Date.now,
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;