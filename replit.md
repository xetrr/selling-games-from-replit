# Pixel PC — Replit Project

## Overview
Pixel PC is a gaming e-commerce site for game data, hard drives, and accessories. Built with **Vite + React + TypeScript** (frontend) and **Express** (backend), served together on port 5000.

## Stack
- **Frontend**: React 18, Vite 8, TailwindCSS, React Router v6, TanStack Query
- **Backend**: Express 5 (dev: Vite middleware, prod: standalone Node server)
- **Database**: Supabase (optional — sample data shown if not configured)
- **PDF export**: jsPDF
- **Game info API**: RAWG (via `VITE_RAWG_API_KEY`)

## Key Environment Variables
| Variable | Purpose |
|---|---|
| `VITE_RAWG_API_KEY` | RAWG API for game descriptions, ratings, screenshots |
| `VITE_ADMIN_PASSWORD` | Admin panel login password |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key |

## Project Structure
```
client/          # React frontend
  pages/         # Route pages (Games, HardDrives, Admin, Cart, Contact, ...)
  components/    # Shared components (GameCard, GamePreviewModal, Header, Footer)
  contexts/      # CartContext
  lib/           # supabase.ts, pdf-export.ts, utils.ts
  services/      # rawg.ts, steamgriddb.ts
server/          # Express backend
  index.ts       # createServer() factory
  node-build.ts  # Production entry point (port from env, default 3000)
  routes/        # demo.ts, games-api.ts
shared/          # Shared types (api.ts)
```

## Features
- **Games page**: Browse and search games. Data from Supabase DB or sample fallback.
- **Game preview modal**: Description, rating, Metacritic score, screenshots, trailer, source info.
- **Hard Drives page**: Product listings with capacity, type, speed, price.
- **Cart**: Add games, checkout requires customer name + phone, exports PDF + TXT receipt.
- **Contact page**: WhatsApp (01559665337), Phone, Facebook, Location.
- **Admin panel** (`/admin`): Manage games (with source field) and hard drives via password-protected dashboard. SQL setup guide included.

## Supabase Tables
### games
```sql
id TEXT PRIMARY KEY, name TEXT, image_url TEXT, size TEXT, source TEXT, created_at TIMESTAMPTZ
```
### hard_drives
```sql
id TEXT PRIMARY KEY, name TEXT, image_url TEXT, capacity TEXT, type TEXT, speed TEXT, price TEXT, description TEXT, created_at TIMESTAMPTZ
```

## Contact Info
- Phone/WhatsApp: 01559665337
- Social: Facebook only (YouTube removed)

## Dev
```bash
pnpm run dev   # starts on port 5000
```
