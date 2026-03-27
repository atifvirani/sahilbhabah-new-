# Sahil Bhabha - Official Digital Portfolio

A production-ready, highly optimized, and interactive digital portfolio for Sahil Bhabha, Assembly Coordinator for BJP and District Social Media In-charge of BJYM Bilaspur.

![Political Portfolio Application](public/images/sahil-bhabha-hero.png)

## 🌟 Key Features

* **Progressive Web App (PWA):** Installable as a native app directly to mobile home screens for direct political campaigning and supporter updates.
* **Premium Animations:** Custom "Typewriter" hooks for Hindi slogans, scroll-reveal fades, and subtle floating image effects to ensure a state-of-the-art UI experience.
* **Supabase Integration:** Fully functional PostgreSQL database + CMS pipeline for Articles, Media/Gallery, Reels, and Contact Forms.
* **Obfuscated Secure Admin Panel:** A secure CMS Dashboard at `/SBadmin` fortified with Supabase Authentication and a Forgot Password recovery flow. 
* **Complete SEO Toolkit:** Features JSON-LD `Schema.org` structured data, optimized Open Graph imagery, Twitter card markup, and precise keyword targeting for maximum political discoverability.
* **Dynamic Warm Grading:** Deep global CSS optimizations replacing flat whites with premium soft-orange gradients (`.orange-warm-bg`) to subconsciously brand Indian political identities.

## 🛠️ Technology Stack

* **Frontend:** React 18, Vite, TypeScript, Tailwind CSS
* **Database / Auth:** Supabase (Auth, Postgres, Storage)
* **Routing:** Wouter
* **PWA Engine:** `vite-plugin-pwa`
* **Icons & Typography:** Lucide React, Google Fonts (Poppins & Noto Sans Devanagari)
* **Package Manager:** `npm` / `pnpm`

## 🚀 Getting Started

### 1. Requirements

* Node.js v18+ 
* A Supabase Project (Database & Authentication Modules Enabled)

### 2. Environment Variables

Create a `.env` file in the root of the project with your valid Supabase credentials:

```bash
VITE_SUPABASE_URL="https://zscvhhqpaeexqdhmeoyv.supabase.co"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key-here"
```

### 3. Installation

To install dependencies, run:

```bash
npm install
# OR if using pnpm
pnpm install
```

### 4. Running the Development Server

```bash
npm run dev
# OR
pnpm run dev
```

Navigate to `http://localhost:5173/` to view the application.

### 5. Production Build

To build the application for production, run:

```bash
npm run build
```

The output will be generated in the `dist/public/` directory (or standard `dist`), ready to easily deploy on Vercel, Netlify, or Apache/Nginx.

## 🛡️ Admin Dashboard Access

The administrative dashboard (CMS) is heavily protected from unauthorized public snooping by an obfuscated route URL. 

* **To access CMS:** Navigate to `/SBadmin`
* **Authentication:** Use your registered Supabase Admin email (e.g., `test@gmail.com` or `atifviranizoom@gmail.com`) to sign in securely.
* **Forgot Password:** A password recovery flow securely routes password resets directly to the admin email on file via Supabase.

## 📱 PWA specific instructions 
Because this application is a Progressive Web App (PWA), building requires serving over HTTPS (or `localhost`) for the Service Worker to register successfully. On phones, Android users will see an automatic installation prompt. iOS users can manually "Add to Home Screen" via Safari.

## © License
Copyright © 2026. All Rights Reserved. Not for unauthorized distribution.
