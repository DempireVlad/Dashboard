# Acme Dashboard

A learning dashboard project built with `Next.js`, `PostgreSQL`, and `NextAuth`, featuring authentication, customer management, and invoice management.

## 📝 Project Note

This project was **not built entirely from scratch**. It was started from the official **Next.js Learn Dashboard starter template** and then customized, completed, and improved during the learning process.

## 🚀 Features

- authentication with `NextAuth`
- protected `dashboard` routes
- dashboard overview with key statistics
- customers list page
- invoices list page
- create, edit, and delete invoices
- search and pagination
- database seeding through the `/seed` route

## 🛠️ Technology

| Technology                | Purpose                             |
| ------------------------- | ----------------------------------- |
| `Next.js 16`              | App Router, SSR, Server Actions     |
| `React 19`                | UI components                       |
| `TypeScript`              | Static typing                       |
| `Tailwind CSS`            | Styling                             |
| `NextAuth`                | Authentication and route protection |
| `PostgreSQL` + `postgres` | Database                            |
| `Zod`                     | Form validation                     |

## 📁 Structure

```bash
app/
  dashboard/         # overview, customers, invoices
  login/             # login page
  seed/              # demo database seeding
  lib/               # data fetching, actions, types
  ui/                # UI components
```

## ⚙️ Run Locally

1. Install dependencies:

```bash
pnpm install
```

2. Add environment variables to `.env`:

```env
POSTGRES_URL=your_postgres_url
DATABASE_URL=your_database_url
AUTH_SECRET=your_auth_secret
```

3. Start the development server:

```bash
pnpm dev
```

4. Open in the browser:

```text
http://localhost:3000
```

## 🌱 Seed Demo Data

After starting the app, open:

```text
http://localhost:3000/seed
```

This will create the tables and fill them with demo data.

## 🔐 Demo Login

```text
email: user@nextmail.com
password: 123456
```

## 📜 Useful Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```
