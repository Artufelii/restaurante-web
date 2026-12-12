# El Rincón

Restaurant management app: take table orders, track open tables, charge payments and review daily totals, with real-time updates over Socket.IO.

**Live demo:** [elrincon.arturoalvarez.website](https://elrincon.arturoalvarez.website/)  
**Demo access:** `Artufelii` / `Suavicrema2709`

## Stack

- **Next.js 12** (pages router) — UI and API routes in one project
- **React 18 + MUI 5** — interface
- **MongoDB + Mongoose** — meals, orders, payments and users
- **Socket.IO** — live menu and table updates
- **JWT + bcrypt** — authentication
- **react-to-print** — printable tickets and reports

## Features

- Login and registration with hashed passwords and JWT sessions.
- Order screen with the menu grouped by category, quantities and notes.
- Table map: open, edit and close tables.
- Cash register and payment registration (cash and card).
- Daily totals ("cortes") and printable reports.
- Socket.IO connection authenticated with the same JWT, so the menu and tables update without refreshing.

## Project structure

```text
pages/              Screens + API routes (pages/api)
pages/api/socket.js Socket.IO handler attached to the Next.js server
models/             Mongoose schemas: Meals, Orders, Pagos, Users
config/db.js        Cached MongoDB connection
context/            Socket and global state providers
middleware/auth.js  withAuth wrapper for API routes (and role checks)
helpers/            Fetch helpers and JWT utilities
```

## Environment variables

Copy `.env.example` to `.env` and fill in your own values:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify tokens |
| `NEXT_PUBLIC_CORS_ORIGIN` | Origin allowed by the API |
| `NEXT_PUBLIC_SOCKET_HOST` | Socket.IO server URL used by the client |

## Run locally

Requirements: Node.js 18+ and a MongoDB database.

```bash
yarn install
cp .env.example .env   # then edit the values
yarn dev
```

Open `http://localhost:3000`. The API routes live under `/api` and the Socket.IO endpoint is `/api/socket`.

## Deploy

The project is ready for Vercel: API routes and the Socket.IO handler run in the same deployment, and the MongoDB connection is cached between invocations in `config/db.js`.
