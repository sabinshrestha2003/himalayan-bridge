import mongoose, { Schema, Document } from "mongoose";

export interface IPageVisit extends Document {
  page: string;
  referrer: string;
  userAgent: string;
  createdAt: Date;
}

const PageVisitSchema = new Schema<IPageVisit>({
  page: { type: String, required: true },
  referrer: { type: String, default: "" },
  userAgent: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

PageVisitSchema.index({ createdAt: -1 });

export default mongoose.models.PageVisit ||
  mongoose.model<IPageVisit>("PageVisit", PageVisitSchema);
