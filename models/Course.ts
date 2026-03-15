import mongoose, { Schema, Document } from "mongoose";

export type CourseType = "japanese-language" | "korean-language" | "ielts-prep" | "pte-prep" | "gre-sat-prep";

export interface ICourse extends Document {
  title: string;
  description: string;
  duration: string;
  schedule: string;
  fee: string;
  level: "beginner" | "intermediate" | "advanced";
  type: CourseType;
  isActive: boolean;
  createdAt: Date;
}

const CourseSchema = new Schema<ICourse>({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  schedule: { type: String, required: true },
  fee: { type: String, required: true },
  level: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
  type: { type: String, enum: ["japanese-language", "korean-language", "ielts-prep", "pte-prep", "gre-sat-prep"], default: "japanese-language" },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Course ||
  mongoose.model<ICourse>("Course", CourseSchema);
