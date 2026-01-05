import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    university: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "University",
      required: true,
    },
    level: { type: String },
    duration: { type: String },
    fee: { type: Number },
    country: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Course", CourseSchema);
