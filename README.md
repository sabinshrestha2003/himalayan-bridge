# Himalayan Bridge Education

Education consultancy web app helping Nepali students pursue quality education in Japan.

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** NextAuth.js v5
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Deploy:** Vercel

## Setup

```bash
git clone <repo-url>
cd himalayan-bridge
npm install
```

### Environment Variables

Create `.env.local`:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/himalayan-bridge
NEXTAUTH_SECRET=your-random-secret
NEXTAUTH_URL=http://localhost:3000
```

### Seed Database

```bash
npm run seed
```

Creates: admin user (`admin@himalayanbridge.com` / `Admin@123`), 5 courses, 3 blog posts.

### Run

```bash
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## Project Structure

```
app/(public)/     — Public pages (Home, About, Courses, Visa, Blog, Contact)
app/admin/        — Admin login + dashboard (contacts, blog, courses)
app/api/          — API routes (contact, blog, courses, analytics, auth)
components/       — UI, layout, public, admin components
lib/              — MongoDB connection, NextAuth config, utilities
models/           — Mongoose schemas (Admin, Contact, Blog, Course, PageVisit)
scripts/          — Database seed script
middleware.ts     — Protects /admin/dashboard/* routes
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXTAUTH_SECRET` | Random secret for session JWT |
| `NEXTAUTH_URL` | App URL (http://localhost:3000 for dev) |
