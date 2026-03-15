import mongoose, { Schema, Document } from "mongoose";

export interface IVisaStep {
  step: number;
  title: string;
  description: string;
}

export interface IDocCategory {
  category: string;
  items: string[];
}

export interface ILangReqs {
  ielts: string;
  pte: string;
  toefl: string;
  notes: string;
}

export interface ICostEstimate {
  tuitionMin: number;
  tuitionMax: number;
  livingCost: number;
  currency: string;
}

export interface IUniversity {
  name: string;
  location: string;
  ranking: string;
  popularCourses: string[];
}

export interface IDestination extends Document {
  country: string;
  title: string;
  flag: string;
  heroImage: string;
  visaSteps: IVisaStep[];
  documents: IDocCategory[];
  languageRequirements: ILangReqs;
  costEstimate: ICostEstimate;
  universities: IUniversity[];
  isActive: boolean;
  createdAt: Date;
}

const DestinationSchema = new Schema<IDestination>({
  country: { type: String, required: true, unique: true, lowercase: true },
  title: { type: String, required: true },
  flag: { type: String, required: true },
  heroImage: { type: String, default: "" },
  visaSteps: [{
    step: Number,
    title: String,
    description: String,
  }],
  documents: [{
    category: String,
    items: [String],
  }],
  languageRequirements: {
    ielts: String,
    pte: String,
    toefl: String,
    notes: String,
  },
  costEstimate: {
    tuitionMin: Number,
    tuitionMax: Number,
    livingCost: Number,
    currency: String,
  },
  universities: [{
    name: String,
    location: String,
    ranking: String,
    popularCourses: [String],
  }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Destination ||
  mongoose.model<IDestination>("Destination", DestinationSchema);
