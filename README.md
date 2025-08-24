Tiles MERN E-commerce
=====================

Monorepo with `server` (Express + MongoDB + Passport Google OAuth + JWT cookie) and `client` (CRA + Tailwind + Redux Toolkit + React Router).

Prerequisites
-------------
- Node 18+
- MongoDB running locally (or Atlas URI)
- Google OAuth credentials (Client ID/Secret)

Setup
-----

1) Server

```bash
cd server
# Update .env values (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET)
npm run seed   # start Mongo first
npm run dev
```

Env keys used:
- PORT=5000
- CLIENT_URL=http://localhost:3000
- MONGODB_URI=mongodb://127.0.0.1:27017/tiles_mern
- JWT_SECRET=your_secret
- API_BASE_URL=http://localhost:5000
- GOOGLE_CLIENT_ID=...
- GOOGLE_CLIENT_SECRET=...

2) Client

```bash
cd client
npm start
```

Features
--------
- Products list and detail pages
- Cart add/update/remove with totals
- Google OAuth login; JWT stored in HttpOnly cookie
- Proxy `/api` calls to server in dev

API
---
- GET /api/products
- GET /api/products/:id
- GET /api/cart (auth)
- POST /api/cart (auth)
- PUT /api/cart (auth)
- DELETE /api/cart/:productId (auth)
- GET /api/auth/me
- GET /api/auth/google

Architecture
------------
See diagram in repo (Cursor renders Mermaid).

```mermaid
flowchart LR
  A["Browser (React + Redux)"] -->|"REST /api/*"| B["Express Server"]
  B -->|"Mongoose ODM"| C["MongoDB (Products, Users, Carts)"]
  A -->|"OAuth login"| D["Google OAuth 2.0"]
  D -->|"Callback /api/auth/google/callback"| B
  B -->|"JWT HttpOnly Cookie"| A
  A -->|"Fetch products"| B
  A -->|"Cart ops (add/update/delete)"| B
```

Notes
-----
- Start MongoDB before seeding and running the server.
- For production, set secure cookies and CORS origin appropriately.

