# Notes Manager Setup Instructions

This guide provides steps to install, configure, and run your Notes Manager web application.

## Prerequisites
- **Node.js**: v18 or newer
- **pnpm**: v8 or newer
- **PostgreSQL**: A running instance (local, Neon, or Supabase)

## Steps

### 1. Database Configuration
1. Open the `.env` file in the root of your project.
2. Replace the `DATABASE_URL` with your actual PostgreSQL connection string.  
   If you are using Neon or Supabase, it usually looks like this:
   `postgresql://user:password@hostname/dbname?sslmode=require`

### 2. Environment Variables
In the same `.env` file, change `BETTER_AUTH_SECRET` to a strong, random string (e.g. generated via `openssl rand -base64 32`). Stay with `http://localhost:3000` for `BETTER_AUTH_URL` if you are testing locally.

### 3. Setup Prisma Config
Now that your database is linked, push the schema:
```bash
pnpm dlx prisma db push
```

*Optionally, to seed or view your data locally, generate the Prisma client or run Prisma Studio:*
```bash
pnpm dlx prisma generate
pnpm dlx prisma studio
```

### 4. Run the Development Server
Start your server on `localhost:3000`:
```bash
pnpm dev
```

### 5. Start Taking Notes!
- Navigate to `http://localhost:3000`.
- The root page will safely redirect you to the dashboard.
- If unauthenticated, it will take you to `/login`.
- Explore signing up, creating notes, editing, and using search!

## Folder Architecture Overview
- `/prisma` - Database schema (`schema.prisma`)
- `/src/app/api` - Next.js API Routes for Notes and Better Auth.
- `/src/lib` - Core setup for Prisma and Better Auth configured here.
- `/src/store` - Zustand store for client-side state management (Notes UI).
- `/src/components/ui` - Shadcn UI modern components.
- `/src/app/(login|signup|dashboard)` - Page layouts and logic.
