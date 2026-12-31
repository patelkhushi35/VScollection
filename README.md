# VS Collection

A MERN starter for a custom tailoring shop: a React/Vite storefront backed by an Express API and MongoDB. Customers can request appointments and orders as guests; only shop administration requires an account.

## Requirements

- Node.js 20.19+ or 22.12+
- MongoDB running locally, or a MongoDB Atlas connection string

## Get started

1. Install dependencies from the project root:

   ```sh
   npm install
   npm install --prefix frontend
   npm install --prefix backend
   ```

2. Copy `backend/.env.example` to `backend/.env`, then set `MONGODB_URI` and a unique `JWT_SECRET` of at least 32 characters.
3. Start both apps:

   ```sh
   npm run dev
   ```

   The storefront runs at `http://localhost:5173`; the API runs at `http://localhost:5000`. Vite proxies `/api` requests to Express. The API seeds the three sample tailoring services when MongoDB starts. The API also allows the deployed storefront at `https://vscollection.onrender.com`; set `CLIENT_URL` to allow a different frontend origin.

## Admin account

There is no public registration. Promote a trusted existing database user to admin directly in MongoDB:

```javascript
db.users.updateOne(
  { email: "you@example.com" },
  { $set: { role: "admin" } }
)
```

If you have no existing user to promote, provision an admin record through trusted MongoDB access with a bcrypt-hashed password. Do not expose an admin creation endpoint publicly.

## Included starter features

- Responsive public home, services, gallery, and contact pages
- Guest appointment requests and tailoring orders with contact details and optional measurements; appointment requests are saved and then opened as a prefilled WhatsApp message
- Admin sign-in with hashed-password verification and JWT sessions
- Admin order-status view; customer account order tracking is not included
- Service seeding and API health endpoint

The gallery photos are sample remote images; replace them with shop-owned images before launch. Payments, image uploads, notification delivery, and the remaining administration modules are not wired yet.

## Useful commands

- `npm run dev` — run frontend and backend together
- `npm run build` — build the frontend for production
- `npm run lint` — lint the frontend
- `npm start` — start the API (requires backend environment variables)
