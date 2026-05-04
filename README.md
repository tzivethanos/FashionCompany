# FAShiON — Luxury Boutique Website

Affordable luxury fashion boutique in Lefkimmi, Corfu, Greece.

## Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier works)

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase Setup

a. Create a new project at [supabase.com](https://supabase.com)  
b. Go to **SQL Editor** → run the contents of `supabase/migrations/001_initial.sql`  
c. Go to **Storage** → **New bucket** → Name: `fashion-images` → Public: **YES**  
d. Copy your Project URL and API keys from **Settings → API**

### 3. Environment Variables

```bash
cp .env.example .env.local
```

Fill in all values in `.env.local`.

### 4. Generate Admin Password Hash

```bash
node -e "require('bcryptjs').hash('YourChosenPassword', 12).then(console.log)"
```

Paste the result into `ADMIN_PASSWORD_HASH` in `.env.local`.

### 5. Generate JWT Secret

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the result into `JWT_SECRET` in `.env.local`.

### 6. Add your images to `/public`

- `public/logo.png` — your FAShiON logo
- `public/hero-1.jpg` — black dress editorial photo
- `public/hero-2.jpg` — brown/cognac dress editorial photo

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 8. Admin Access

Visit: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

- **Username:** value from `ADMIN_USERNAME` in `.env.local`
- **Password:** the password you hashed in step 4

### 9. Add Images

1. Log in to the admin panel
2. Select category (Women / Men / Kids)
3. Click **Add Images**
4. Drag & drop or click to upload
5. Images appear on the site immediately

### 10. Update Hero & Logo

- Logo: replace `public/logo.png`
- Hero photos: replace `public/hero-1.jpg` and `public/hero-2.jpg`
- Run `npm run build` to verify

### 11. Deploy to Vercel

1. Push to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add all `.env.local` variables in the Vercel project settings
4. Deploy

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Database | Supabase (PostgreSQL) |
| Storage | Supabase Storage |
| Auth | Custom JWT via HTTP-only cookie |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Cormorant Garamond + Jost (Google Fonts) |

## Project Structure

```
app/
  layout.tsx          — Root layout with fonts + metadata
  page.tsx            — Home page (Hero + Collections + Contact)
  globals.css         — Global styles + CSS variables
  admin/
    page.tsx          — Admin dashboard (protected)
    login/page.tsx    — Login form
  api/
    auth/             — Login + logout routes
    images/           — CRUD image routes
components/
  layout/             — Navbar, Footer
  home/               — HeroSection, CollectionSection, GalleryModal, Lightbox, ContactSection
  admin/              — AdminShell, ImageGrid, ImageCard, UploadModal, CategoryPanel, Toast
  ui/                 — GoldDivider, LuxuryButton, SkeletonGrid
lib/
  auth.ts             — JWT sign/verify, bcrypt compare
  constants.ts        — SITE info, CATEGORIES, HOURS, HERO_IMAGES
  types.ts            — TypeScript interfaces
  animations.ts       — Framer Motion variants
  supabase/           — Client (browser) + Server (service role) Supabase instances
middleware.ts         — Protects /admin/* routes
supabase/
  migrations/         — SQL schema
```
