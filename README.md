# Growth App Store

Internal app launcher for the ZEN.COM growth team. Built with Vite + React + Supabase.

## Deploy in 3 phases

### 1. Supabase
- Create new project at https://supabase.com
- SQL Editor -> paste contents of `schema.sql` -> Run
- Project Settings -> API -> copy **Project URL** and **anon public key**

### 2. GitHub
- Create new empty repo
- Drag all files from this folder into the repo (web UI works)

### 3. Vercel
- Import the GitHub repo at https://vercel.com/new
- Framework preset: **Vite** (auto-detected)
- Environment Variables (add both):
  - `VITE_SUPABASE_URL` = your Supabase project URL
  - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
- Deploy

Share the resulting Vercel URL with the team. Anyone with the link can add/edit/delete apps.

## Updating the design
The visual artifact in Claude is the design playground. When you finalize changes there, port them into `src/App.jsx` here and push to GitHub - Vercel will auto-rebuild.

## Security note
This setup uses Supabase Row Level Security with anon-key CRUD for an internal tool. For stronger access control, swap to Supabase Auth (Google SSO with @zen.com domain whitelist).
