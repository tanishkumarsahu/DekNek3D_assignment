# DekNek3D Workspace

A fully-featured, production-ready secure workspace built with the latest Next.js 15 App Router and Supabase. Features a premium "Midnight Indigo" dark theme, seamless authentication, and real-time database CRUD operations.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router, Server Actions)
- **Styling:** Tailwind CSS v4 (Custom CSS Variables, Glassmorphism)
- **Database & Auth:** Supabase (PostgreSQL, `@supabase/ssr` architecture)
- **Language:** TypeScript
- **Deployment:** Ready for Vercel

## ✨ Key Features

- **Secure Authentication:** Cookie-based Server-Side Rendering (SSR) auth using Supabase.
- **Protected Routes:** Next.js Middleware blocks unauthenticated users from accessing the dashboard.
- **Row Level Security (RLS):** Database policies ensure users can only create, view, and delete their own private notes.
- **Premium UI/UX:** Heavily customized aesthetic with radial gradient glows, fully controlled React 19 forms, smooth entry animations (`tailwindcss-animate`), and custom toast notifications.
- **Optimized Interactions:** Zero-reload forms leveraging `useActionState` to gracefully handle server errors without wiping user input.

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/deknek3d.git
cd deknek3d
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 4. Setup Supabase Database

Run the following SQL in your Supabase SQL Editor to create the `notes` table and enable Row Level Security:

```sql
create table notes (
  id bigint primary key generated always as identity,
  title text not null,
  user_id uuid references auth.users not null default auth.uid()
);

-- Enable RLS
alter table notes enable row level security;

-- Create policies
create policy "Users can view their own notes" on notes for select using (auth.uid() = user_id);
create policy "Users can insert their own notes" on notes for insert with check (auth.uid() = user_id);
create policy "Users can delete their own notes" on notes for delete using (auth.uid() = user_id);
```

### 5. Disable Email Confirmations (Optional for testing)

If you want to instantly log in users upon signup without requiring magic links:
1. Go to **Supabase Dashboard > Authentication > Providers > Email**
2. Toggle **Confirm email** to **OFF**.

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Design Philosophy

DekNek3D abandons generic boilerplate aesthetics in favor of a customized, high-end SaaS identity. Utilizing deep twilight backgrounds (`#06060c`) and electric indigo accents (`#6366f1`), the application achieves immense depth through blurred backdrop filters, floating shadow layers, and tactile, animated micro-interactions.
