import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) { console.error("MONGODB_URI not defined in .env.local"); process.exit(1); }

const AdminSchema = new mongoose.Schema({ email: { type: String, unique: true, lowercase: true }, passwordHash: String, createdAt: { type: Date, default: Date.now } });
const CourseSchema = new mongoose.Schema({ title: String, description: String, duration: String, schedule: String, fee: String, level: String, isActive: { type: Boolean, default: true }, createdAt: { type: Date, default: Date.now } });
const BlogSchema = new mongoose.Schema({ title: String, slug: { type: String, unique: true }, content: String, excerpt: String, coverImage: { type: String, default: "" }, published: { type: Boolean, default: false } }, { timestamps: true });

async function seed() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI!);
  console.log("Connected.\n");

  const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
  const Course = mongoose.models.Course || mongoose.model("Course", CourseSchema);
  const Blog = mongoose.models.BlogPost || mongoose.model("BlogPost", BlogSchema);

  // Admin
  const exists = await Admin.findOne({ email: "admin@himalayanbridge.com" });
  if (exists) { console.log("Admin already exists."); }
  else {
    const hash = await bcrypt.hash("Admin@123", 12);
    await Admin.create({ email: "admin@himalayanbridge.com", passwordHash: hash });
    console.log("Created admin: admin@himalayanbridge.com / Admin@123");
  }

  // Courses
  if ((await Course.countDocuments()) > 0) { console.log("Courses exist, skipping."); }
  else {
    await Course.insertMany([
      { title: "Japanese for Beginners (JLPT N5)", description: "Start from zero. Learn hiragana, katakana, basic kanji, and everyday phrases. Perfect for students planning to study in Japan.", duration: "3 months", schedule: "Sun-Fri, 7:00-9:00 AM", fee: "NPR 15,000", level: "beginner" },
      { title: "Elementary Japanese (JLPT N4)", description: "Build on your foundations with complex grammar, expanded vocabulary, and reading comprehension with native audio.", duration: "3 months", schedule: "Sun-Fri, 9:00-11:00 AM", fee: "NPR 18,000", level: "beginner" },
      { title: "Intermediate Japanese (JLPT N3)", description: "Understand everyday Japanese. Focus on reading newspapers, writing essays, and natural conversation.", duration: "4 months", schedule: "Sun-Fri, 11:00 AM-1:00 PM", fee: "NPR 22,000", level: "intermediate" },
      { title: "Upper Intermediate (JLPT N2)", description: "Required for most universities. Master complex grammar, 1000+ kanji, academic reading/writing, and business Japanese.", duration: "6 months", schedule: "Sun-Fri, 2:00-4:00 PM", fee: "NPR 28,000", level: "advanced" },
      { title: "Conversational Japanese", description: "Practice-focused class for real-world communication. Role-play scenarios: shopping, dining, directions, daily life.", duration: "2 months", schedule: "Sat, 10:00 AM-1:00 PM", fee: "NPR 10,000", level: "beginner" },
    ]);
    console.log("Created 5 courses.");
  }

  // Blog posts
  if ((await Blog.countDocuments()) > 0) { console.log("Blog posts exist, skipping."); }
  else {
    await Blog.insertMany([
      { title: "5 Things to Know Before Studying in Japan", slug: "5-things-before-studying-japan", excerpt: "Essential tips every Nepali student should know before moving to Japan.", content: "<h2>1. Start Learning Japanese Early</h2><p>Even if your program is in English, basic Japanese improves daily life significantly.</p><h2>2. Understand the Cost of Living</h2><p>Tokyo is expensive, but Fukuoka, Sendai, and Sapporo offer lower costs. Budget ¥80,000-120,000/month.</p><h2>3. Part-time Work is Allowed</h2><p>Student visa holders can work up to 28 hours/week in convenience stores, restaurants, and translation.</p><h2>4. Health Insurance is Mandatory</h2><p>National Health Insurance covers 70% of costs at ~¥1,500/month for students.</p><h2>5. Cultural Adaptation Takes Time</h2><p>Be patient as you adjust to punctuality, respect, and indirect communication norms.</p>", published: true },
      { title: "JLPT Study Guide: Pass N5 in 3 Months", slug: "jlpt-n5-study-guide", excerpt: "A practical study plan to pass JLPT N5 in three months of dedicated study.", content: "<h2>What is JLPT N5?</h2><p>Entry-level test: ~100 kanji, 800 vocabulary words, elementary grammar.</p><h2>Month 1: Scripts & Vocabulary</h2><p>Master hiragana and katakana. Learn 15-20 new words per day.</p><h2>Month 2: Grammar & Kanji</h2><p>Study ~80 grammar patterns. Learn 3-5 kanji per day using spaced repetition.</p><h2>Month 3: Practice Tests</h2><p>Take weekly practice tests. Focus on weak areas. Practice listening daily.</p>", published: true },
      { title: "Student Visa: Nepal to Japan Step by Step", slug: "student-visa-nepal-japan", excerpt: "Complete guide to the Japanese student visa application process for Nepali students.", content: "<h2>Step 1: Choose Your School</h2><p>Research location, fees, curriculum, and student support services.</p><h2>Step 2: Prepare Documents</h2><p>Academic certificates, financial docs, passport — all need official translations.</p><h2>Step 3: Apply for COE</h2><p>Your school applies for Certificate of Eligibility. Takes 1-3 months.</p><h2>Step 4: Visa Application</h2><p>Submit at Japanese Embassy in Kathmandu. Processing: 5-7 business days.</p><h2>Step 5: Pre-departure</h2><p>Book flights, arrange accommodation, attend orientation, exchange currency.</p>", published: true },
    ]);
    console.log("Created 3 blog posts.");
  }

  console.log("\nSeed complete!");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((e) => { console.error("Seed error:", e); process.exit(1); });
