import mongoose from "mongoose";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) { console.error("MONGODB_URI not set"); process.exit(1); }

const DestSchema = new mongoose.Schema({
  country: { type: String, unique: true, lowercase: true }, title: String, flag: String, heroImage: String,
  visaSteps: [{ step: Number, title: String, description: String }],
  documents: [{ category: String, items: [String] }],
  languageRequirements: { ielts: String, pte: String, toefl: String, notes: String },
  costEstimate: { tuitionMin: Number, tuitionMax: Number, livingCost: Number, currency: String },
  universities: [{ name: String, location: String, ranking: String, popularCourses: [String] }],
  isActive: { type: Boolean, default: true }, createdAt: { type: Date, default: Date.now },
});

const CourseSchema = new mongoose.Schema({
  title: String, description: String, duration: String, schedule: String, fee: String,
  level: String, type: { type: String, default: "japanese-language" },
  isActive: { type: Boolean, default: true }, createdAt: { type: Date, default: Date.now },
});

async function seed() {
  console.log("Connecting...");
  await mongoose.connect(MONGODB_URI!);
  console.log("Connected.\n");

  const Dest = mongoose.models.Destination || mongoose.model("Destination", DestSchema);
  const Course = mongoose.models.Course || mongoose.model("Course", CourseSchema);

  // --- Update existing courses to have type: "japanese-language" ---
  const updated = await Course.updateMany({ type: { $exists: false } }, { $set: { type: "japanese-language" } });
  console.log(`Updated ${updated.modifiedCount} existing courses with type: japanese-language`);

  // --- Seed new courses ---
  const newCourses = [
    { title: "IELTS Preparation — Beginner", description: "Comprehensive IELTS preparation covering all four modules: Listening, Reading, Writing, and Speaking. Ideal for students targeting Band 5.5-6.5 for university admissions in Australia, UK, New Zealand, and Canada.", duration: "3 months", schedule: "Sun-Fri, 6:00-8:00 AM", fee: "NPR 20,000", level: "beginner", type: "ielts-prep" },
    { title: "IELTS Preparation — Advanced", description: "Intensive IELTS training for students targeting Band 7.0+. Focuses on advanced writing techniques, complex reading passages, and fluency in speaking with mock tests every week.", duration: "2 months", schedule: "Sun-Fri, 4:00-6:00 PM", fee: "NPR 18,000", level: "advanced", type: "ielts-prep" },
    { title: "PTE Academic — Intensive", description: "Fast-track PTE Academic preparation covering all question types. Computer-based practice tests, AI scoring analysis, and targeted improvement strategies for quick results.", duration: "6 weeks", schedule: "Sun-Fri, 6:00-8:30 AM", fee: "NPR 16,000", level: "intermediate", type: "pte-prep" },
    { title: "PTE Academic — Regular", description: "Thorough PTE preparation at a comfortable pace. Covers all sections with emphasis on speaking and writing modules that Nepali students find challenging.", duration: "3 months", schedule: "Sun-Fri, 8:00-10:00 AM", fee: "NPR 22,000", level: "beginner", type: "pte-prep" },
    { title: "GRE / SAT Preparation", description: "Complete preparation for GRE (graduate) and SAT (undergraduate) standardized tests. Covers quantitative reasoning, verbal reasoning, analytical writing, and test-taking strategies.", duration: "4 months", schedule: "Sat-Thu, 3:00-5:00 PM", fee: "NPR 25,000", level: "advanced", type: "gre-sat-prep" },
    { title: "Korean Language — Beginner (TOPIK I)", description: "Learn Korean from scratch targeting TOPIK Level 1-2. Covers Hangul writing system, basic grammar, essential vocabulary, and everyday conversation for studying or working in South Korea.", duration: "4 months", schedule: "Sun-Fri, 7:00-9:00 AM", fee: "NPR 17,000", level: "beginner", type: "korean-language" },
    { title: "Korean Language — Intermediate (TOPIK II)", description: "Advance your Korean to TOPIK Level 3-4. Complex grammar patterns, academic vocabulary, reading comprehension, and writing skills required for Korean university admissions.", duration: "4 months", schedule: "Sun-Fri, 9:00-11:00 AM", fee: "NPR 20,000", level: "intermediate", type: "korean-language" },
  ];

  for (const c of newCourses) {
    const exists = await Course.findOne({ title: c.title });
    if (!exists) { await Course.create(c); console.log(`Created course: ${c.title}`); }
    else { console.log(`Course exists: ${c.title}`); }
  }

  // --- Seed destinations ---
  const destinations = [
    {
      country: "australia", title: "Study in Australia", flag: "🇦🇺",
      visaSteps: [
        { step: 1, title: "Choose Course & University", description: "Select a CRICOS-registered course and receive a Confirmation of Enrolment (CoE) from an Australian institution." },
        { step: 2, title: "Gather Documents", description: "Prepare academic transcripts, English proficiency scores (IELTS/PTE), financial evidence, and health insurance (OSHC)." },
        { step: 3, title: "Submit Online Application", description: "Apply for Student Visa (subclass 500) through the ImmiAccount portal with all supporting documents." },
        { step: 4, title: "Health Examination", description: "Complete a medical examination at a Bupa-approved panel physician in Kathmandu." },
        { step: 5, title: "Biometrics & Interview", description: "Provide biometrics at the VFS Global center. Some applicants may be called for an interview." },
        { step: 6, title: "Visa Decision", description: "Processing takes 4-6 weeks. Once granted, arrange flights and accommodation for your arrival." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts & certificate", "Bachelor's degree transcripts (if applicable)", "IELTS/PTE/TOEFL score report"] },
        { category: "Financial", items: ["Bank statement showing AUD 21,041/year living costs", "Tuition fee payment receipt or loan approval", "Sponsor's income proof & tax returns", "GTE (Genuine Temporary Entrant) statement"] },
        { category: "Personal", items: ["Valid passport (min 6 months validity)", "Passport-size photographs", "Birth certificate", "Police clearance certificate", "OSHC health insurance policy"] },
      ],
      languageRequirements: { ielts: "Overall 6.0 (no band below 5.5)", pte: "Overall 50 (no section below 42)", toefl: "iBT 60-80 depending on university", notes: "Foundation/pathway programs may accept IELTS 5.5. Some universities accept Duolingo English Test (DET) score of 95+." },
      costEstimate: { tuitionMin: 15000, tuitionMax: 33000, livingCost: 1400, currency: "AUD" },
      universities: [
        { name: "University of Melbourne", location: "Melbourne, VIC", ranking: "Top 15 globally", popularCourses: ["Engineering", "Business", "Computer Science"] },
        { name: "University of Sydney", location: "Sydney, NSW", ranking: "Top 20 globally", popularCourses: ["Medicine", "Law", "Architecture"] },
        { name: "Monash University", location: "Melbourne, VIC", ranking: "Top 50 globally", popularCourses: ["Pharmacy", "Engineering", "IT"] },
        { name: "University of Queensland", location: "Brisbane, QLD", ranking: "Top 50 globally", popularCourses: ["Environmental Science", "Tourism", "Business"] },
        { name: "RMIT University", location: "Melbourne, VIC", ranking: "Top 200 globally", popularCourses: ["Design", "IT", "Engineering"] },
        { name: "Deakin University", location: "Geelong/Melbourne, VIC", ranking: "Top 300 globally", popularCourses: ["Nursing", "Business", "Cybersecurity"] },
      ],
    },
    {
      country: "uk", title: "Study in the United Kingdom", flag: "🇬🇧",
      visaSteps: [
        { step: 1, title: "Receive CAS", description: "Get a Confirmation of Acceptance for Studies (CAS) from a UK-licensed institution after paying the deposit." },
        { step: 2, title: "Prepare Documents", description: "Gather academic records, English proficiency proof, financial documents, and tuberculosis test results." },
        { step: 3, title: "Online Application", description: "Apply for Student Visa (Tier 4) through the UK Visas & Immigration website and pay the visa fee (£490) and IHS surcharge." },
        { step: 4, title: "TB Test", description: "Complete a tuberculosis screening test at the IOM clinic in Kathmandu (mandatory for Nepali applicants)." },
        { step: 5, title: "Biometrics Appointment", description: "Attend your appointment at VFS Global Kathmandu for fingerprints and photograph." },
        { step: 6, title: "Visa Decision", description: "Standard processing takes 3-4 weeks. Priority service (5-7 working days) available for additional fee." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts & certificate", "Bachelor's degree transcripts (if applicable)", "IELTS UKVI or equivalent English test score"] },
        { category: "Financial", items: ["Bank statement showing £1,334/month (London) or £1,023/month (outside London)", "Funds held for 28 consecutive days", "Education loan sanction letter (if applicable)", "Sponsor declaration and relationship proof"] },
        { category: "Personal", items: ["Valid passport", "CAS reference number", "Passport-size photographs", "TB test certificate from IOM Kathmandu", "Police clearance certificate", "ATAS certificate (for certain courses)"] },
      ],
      languageRequirements: { ielts: "UKVI IELTS 6.0 overall (5.5 per component)", pte: "Overall 54 (51 per section)", toefl: "iBT 72-80 depending on university", notes: "Must use IELTS for UKVI (not academic IELTS). Pre-sessional English courses available for students slightly below requirements." },
      costEstimate: { tuitionMin: 12000, tuitionMax: 38000, livingCost: 1200, currency: "GBP" },
      universities: [
        { name: "University of Oxford", location: "Oxford, England", ranking: "Top 5 globally", popularCourses: ["PPE", "Medicine", "Law"] },
        { name: "University College London (UCL)", location: "London, England", ranking: "Top 10 globally", popularCourses: ["Architecture", "Engineering", "Economics"] },
        { name: "University of Manchester", location: "Manchester, England", ranking: "Top 30 globally", popularCourses: ["Business", "Computer Science", "Engineering"] },
        { name: "University of Edinburgh", location: "Edinburgh, Scotland", ranking: "Top 30 globally", popularCourses: ["Medicine", "AI", "Veterinary Science"] },
        { name: "University of Leeds", location: "Leeds, England", ranking: "Top 100 globally", popularCourses: ["Business", "Engineering", "Media"] },
        { name: "University of the West of England", location: "Bristol, England", ranking: "Top 50 in UK", popularCourses: ["Nursing", "Architecture", "Business"] },
      ],
    },
    {
      country: "usa-canada", title: "Study in USA & Canada", flag: "🇺🇸🇨🇦",
      visaSteps: [
        { step: 1, title: "Receive I-20 (USA) / LOA (Canada)", description: "Get Form I-20 from a SEVP-certified US school, or a Letter of Acceptance from a DLI-designated Canadian institution." },
        { step: 2, title: "Pay SEVIS Fee (USA) / Application Fee", description: "Pay the I-901 SEVIS fee of $350 for USA. For Canada, pay the study permit application fee of CAD 150." },
        { step: 3, title: "Complete Application", description: "USA: Fill DS-160 online. Canada: Apply online through IRCC portal. Upload all required documents." },
        { step: 4, title: "Financial Documentation", description: "Show proof of funds covering tuition + living expenses for at least the first year of study." },
        { step: 5, title: "Visa Interview (USA) / Biometrics (Canada)", description: "USA: Attend interview at US Embassy Kathmandu. Canada: Provide biometrics at VFS Global." },
        { step: 6, title: "Visa Issuance", description: "USA: F-1 visa stamped in passport (1-2 weeks). Canada: Study permit processing takes 8-12 weeks." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts & certificate", "Bachelor's degree (if applicable)", "GRE/SAT/GMAT scores (USA)", "IELTS/TOEFL/PTE/Duolingo score"] },
        { category: "Financial", items: ["Bank statements (min $30,000-50,000 USD)", "Sponsor's financial documents & affidavit", "Education loan approval letter", "Scholarship letter (if any)", "I-20/LOA showing program cost"] },
        { category: "Personal", items: ["Valid passport (min 6 months validity)", "DS-160 confirmation (USA) / IMM forms (Canada)", "Passport photographs", "Police clearance certificate", "Statement of Purpose", "Resume/CV", "Medical examination report (Canada)"] },
      ],
      languageRequirements: { ielts: "6.5 overall (6.0 per band) — varies by university", pte: "58-65 overall depending on university", toefl: "iBT 80-100 (USA), 80-90 (Canada)", notes: "Many US universities accept Duolingo (105+). Canadian universities also accept CAEL. GRE required for most US graduate programs (300+ competitive)." },
      costEstimate: { tuitionMin: 20000, tuitionMax: 55000, livingCost: 1500, currency: "USD" },
      universities: [
        { name: "Massachusetts Institute of Technology (MIT)", location: "Cambridge, MA, USA", ranking: "Top 3 globally", popularCourses: ["Engineering", "Computer Science", "AI"] },
        { name: "University of Toronto", location: "Toronto, Canada", ranking: "Top 25 globally", popularCourses: ["Engineering", "Business", "Computer Science"] },
        { name: "University of British Columbia", location: "Vancouver, Canada", ranking: "Top 40 globally", popularCourses: ["Forestry", "Mining Engineering", "Business"] },
        { name: "New York University (NYU)", location: "New York, NY, USA", ranking: "Top 30 globally", popularCourses: ["Business", "Film", "Law"] },
        { name: "University of Alberta", location: "Edmonton, Canada", ranking: "Top 120 globally", popularCourses: ["Engineering", "AI", "Health Sciences"] },
        { name: "Arizona State University", location: "Tempe, AZ, USA", ranking: "Top 200 globally", popularCourses: ["Business", "Engineering", "Sustainability"] },
        { name: "Conestoga College", location: "Kitchener, Canada", ranking: "Top Polytechnic in Canada", popularCourses: ["IT", "Business", "Health Sciences"] },
      ],
    },
    {
      country: "new-zealand", title: "Study in New Zealand", flag: "🇳🇿",
      visaSteps: [
        { step: 1, title: "Choose Course & Provider", description: "Select an NZQA-approved course and receive an Offer of Place from a New Zealand education provider." },
        { step: 2, title: "Prepare Documents", description: "Gather academic transcripts, English test scores, financial evidence, and medical/police certificates." },
        { step: 3, title: "Online Visa Application", description: "Apply for a Student Visa through Immigration New Zealand's online portal." },
        { step: 4, title: "Medical & Chest X-ray", description: "Complete a medical examination and chest X-ray at an approved panel physician in Kathmandu." },
        { step: 5, title: "Pay Fees & Submit", description: "Pay the visa application fee (NZD 375) and submit all documents. Processing takes 4-8 weeks." },
        { step: 6, title: "Visa Approval & Travel", description: "Once approved, pay remaining tuition, arrange accommodation, and book flights to New Zealand." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts", "Bachelor's degree (if applicable)", "IELTS/PTE/TOEFL score report"] },
        { category: "Financial", items: ["Bank statement showing NZD 20,000/year living costs", "Tuition fee receipt or offer letter showing fees", "Financial guarantee from sponsor", "Scholarship letter (if applicable)"] },
        { category: "Personal", items: ["Valid passport", "Passport-size photographs", "Police clearance certificate", "Medical & chest X-ray certificates", "Accommodation proof in NZ", "Travel insurance"] },
      ],
      languageRequirements: { ielts: "Overall 6.0 (5.5 per band) for most programs", pte: "Overall 50 (42 per section)", toefl: "iBT 60-80 depending on program", notes: "Pathway programs accept IELTS 5.0-5.5. Some polytechnics have lower requirements. NZCEL (NZ Certificate in English Language) also accepted." },
      costEstimate: { tuitionMin: 12000, tuitionMax: 30000, livingCost: 1200, currency: "NZD" },
      universities: [
        { name: "University of Auckland", location: "Auckland", ranking: "Top 70 globally", popularCourses: ["Engineering", "Business", "Health Sciences"] },
        { name: "University of Otago", location: "Dunedin", ranking: "Top 200 globally", popularCourses: ["Medicine", "Dentistry", "Sciences"] },
        { name: "Victoria University of Wellington", location: "Wellington", ranking: "Top 250 globally", popularCourses: ["Law", "Design", "Public Policy"] },
        { name: "University of Canterbury", location: "Christchurch", ranking: "Top 250 globally", popularCourses: ["Engineering", "Forestry", "Sciences"] },
        { name: "Auckland University of Technology", location: "Auckland", ranking: "Top 400 globally", popularCourses: ["Health Sciences", "IT", "Hospitality"] },
        { name: "Lincoln University", location: "Lincoln, Canterbury", ranking: "Top 400 globally", popularCourses: ["Agriculture", "Food Science", "Environmental Management"] },
      ],
    },
    {
      country: "south-korea", title: "Study in South Korea", flag: "🇰🇷",
      visaSteps: [
        { step: 1, title: "Choose University & Program", description: "Select a Korean university and apply directly or through an agent. Receive your admission letter." },
        { step: 2, title: "Obtain Standard Admission Letter", description: "University issues a Certificate of Admission and applies for your Visa Issuance Number at Korean Immigration." },
        { step: 3, title: "Prepare Visa Documents", description: "Gather financial proof, academic records, Korean/English proficiency scores, and study plan." },
        { step: 4, title: "Apply for D-2/D-4 Visa", description: "Apply at the Korean Embassy in Kathmandu for D-2 (degree) or D-4 (language training) student visa." },
        { step: 5, title: "Visa Interview", description: "Attend the visa interview at the Korean Embassy. Processing takes 1-2 weeks." },
        { step: 6, title: "Arrival & Registration", description: "Upon arrival, register at local immigration office within 90 days and obtain Alien Registration Card." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts & certificate", "Bachelor's degree (if applicable)", "TOPIK score certificate (recommended)", "IELTS/TOEFL for English-taught programs"] },
        { category: "Financial", items: ["Bank statement showing min $10,000 USD", "Sponsor's financial documents", "Tuition deposit receipt", "Scholarship letter (if applicable)"] },
        { category: "Personal", items: ["Valid passport", "Passport-size photographs (3.5x4.5cm)", "Visa application form", "Study plan in Korean or English", "Police clearance certificate", "Medical check-up report", "Family relationship certificate (apostilled)"] },
      ],
      languageRequirements: { ielts: "5.5-6.5 for English-taught programs", pte: "42-58 for English-taught programs", toefl: "iBT 60-80 for English-taught programs", notes: "TOPIK Level 3+ required for Korean-taught programs. Most universities offer 1-year Korean language courses before degree programs. GKS (Government Scholarship) requires TOPIK Level 5+." },
      costEstimate: { tuitionMin: 4000, tuitionMax: 12000, livingCost: 800, currency: "USD" },
      universities: [
        { name: "Seoul National University", location: "Seoul", ranking: "Top 30 globally", popularCourses: ["Engineering", "Medicine", "Business"] },
        { name: "KAIST", location: "Daejeon", ranking: "Top 50 globally", popularCourses: ["AI", "Engineering", "Computer Science"] },
        { name: "Yonsei University", location: "Seoul", ranking: "Top 80 globally", popularCourses: ["Business", "International Studies", "Engineering"] },
        { name: "Korea University", location: "Seoul", ranking: "Top 80 globally", popularCourses: ["Law", "Business", "Political Science"] },
        { name: "Hanyang University", location: "Seoul", ranking: "Top 150 globally", popularCourses: ["Engineering", "Drama", "Business"] },
        { name: "Kyung Hee University", location: "Seoul", ranking: "Top 300 globally", popularCourses: ["Korean Language", "Hospitality", "Medicine"] },
      ],
    },
    {
      country: "japan", title: "Study in Japan", flag: "🇯🇵",
      visaSteps: [
        { step: 1, title: "Choose Language School or University", description: "Select a Japanese language school or university. Apply and receive acceptance/admission letter." },
        { step: 2, title: "COE Application", description: "Your school applies for a Certificate of Eligibility (COE) at the Japanese Immigration Bureau on your behalf." },
        { step: 3, title: "COE Processing", description: "Wait 1-3 months for COE processing. The school sends the original COE to you once approved." },
        { step: 4, title: "Visa Application", description: "Apply for Student Visa at the Japanese Embassy in Kathmandu with your COE and other documents." },
        { step: 5, title: "Embassy Interview", description: "Attend a brief interview at the Embassy. Processing typically takes 5-7 business days." },
        { step: 6, title: "Pre-departure & Arrival", description: "Attend orientation, book flights, exchange currency to JPY. Register at ward office upon arrival in Japan." },
      ],
      documents: [
        { category: "Academic", items: ["SLC/SEE marksheet & certificate", "+2 / A-Level transcripts & certificate", "Japanese language certificate (JLPT N5+ or NAT-TEST)", "150+ hours Japanese study certificate", "Bachelor's degree (for university applicants)"] },
        { category: "Financial", items: ["Bank statement showing ¥2,000,000+ (approx NPR 18 lakhs)", "Sponsor's income certificate & tax returns", "Sponsor's employment certificate", "Property documents (if applicable)", "Education loan approval (if applicable)"] },
        { category: "Personal", items: ["Valid passport (min 2 years validity)", "Certificate of Eligibility (COE) — original", "Visa application form", "Passport-size photos (4.5x4.5cm)", "Birth certificate", "Family relationship certificate", "Statement of Purpose / Study plan", "Police clearance certificate"] },
      ],
      languageRequirements: { ielts: "Not typically required (Japanese language needed)", pte: "Not typically required", toefl: "Required only for English-taught university programs (iBT 72+)", notes: "JLPT N5 minimum for language school entry. JLPT N2 required for most Japanese-taught university programs. EJU (Examination for Japanese University) score needed for national universities." },
      costEstimate: { tuitionMin: 5000, tuitionMax: 15000, livingCost: 900, currency: "USD" },
      universities: [
        { name: "University of Tokyo", location: "Tokyo", ranking: "Top 30 globally", popularCourses: ["Engineering", "Sciences", "Economics"] },
        { name: "Kyoto University", location: "Kyoto", ranking: "Top 50 globally", popularCourses: ["Medicine", "Engineering", "Environmental Science"] },
        { name: "Osaka University", location: "Osaka", ranking: "Top 80 globally", popularCourses: ["Engineering", "Sciences", "Foreign Studies"] },
        { name: "Tohoku University", location: "Sendai", ranking: "Top 100 globally", popularCourses: ["Materials Science", "Engineering", "Medicine"] },
        { name: "Waseda University", location: "Tokyo", ranking: "Top 200 globally", popularCourses: ["Political Science", "Engineering", "International Studies"] },
        { name: "Ritsumeikan Asia Pacific University", location: "Beppu, Oita", ranking: "Top private university", popularCourses: ["International Management", "Asia Pacific Studies"] },
      ],
    },
  ];

  for (const d of destinations) {
    const exists = await Dest.findOne({ country: d.country });
    if (exists) { console.log(`Destination exists: ${d.country}`); }
    else { await Dest.create(d); console.log(`Created destination: ${d.country}`); }
  }

  console.log("\nSeed complete!");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
