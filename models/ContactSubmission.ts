import mongoose, { Schema, Document } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "new" | "read" | "replied";
  createdAt: Date;
}

const ContactSchema = new Schema<IContact>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  message: { type: String, required: true },
  status: { type: String, enum: ["new", "read", "replied"], default: "new" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ContactSubmission ||
  mongoose.model<IContact>("ContactSubmission", ContactSchema);
