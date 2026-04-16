# KopiNusa Commerce - Midtrans Ready Web App

A production-oriented full-stack TypeScript web application designed for Midtrans SNAP verification requirements.

## 1) Full Folder Structure

```text
midtrans/
├─ backend/
│  ├─ prisma/
│  │  └─ schema.prisma
│  ├─ src/
│  │  ├─ config/
│  │  │  └─ env.ts
│  │  ├─ lib/
│  │  │  ├─ midtrans.ts
│  │  │  └─ prisma.ts
│  │  ├─ routes/
│  │  │  ├─ checkout.ts
│  │  │  ├─ midtrans.ts
│  │  │  └─ products.ts
│  │  ├─ utils/
│  │  │  └─ order.ts
│  │  ├─ seed.ts
│  │  ├─ server.ts
│  │  └─ types.d.ts
│  ├─ .env.example
│  ├─ package.json
│  └─ tsconfig.json
├─ frontend/
│  ├─ src/
│  │  ├─ app/
│  │  │  ├─ about/
│  │  │  │  └─ page.tsx
│  │  │  ├─ checkout/
│  │  │  │  └─ [id]/
│  │  │  │     └─ page.tsx
│  │  │  ├─ contact/
│  │  │  │  └─ page.tsx
│  │  │  ├─ privacy/
│  │  │  │  └─ page.tsx
│  │  │  ├─ products/
│  │  │  │  ├─ [id]/
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ page.tsx
│  │  │  ├─ terms/
│  │  │  │  └─ page.tsx
│  │  │  ├─ globals.css
│  │  │  ├─ layout.tsx
│  │  │  ├─ not-found.tsx
│  │  │  └─ page.tsx
│  │  ├─ components/
│  │  │  ├─ CheckoutForm.tsx
│  │  │  ├─ Footer.tsx
│  │  │  ├─ Header.tsx
│  │  │  └─ ProductCard.tsx
│  │  └─ lib/
│  │     ├─ api.ts
│  │     ├─ format.ts
│  │     ├─ midtrans.d.ts
│  │     └─ types.ts
│  ├─ .env.example
│  ├─ next-env.d.ts
│  ├─ next.config.mjs
│  ├─ package.json
│  └─ tsconfig.json
├─ .gitignore
├─ package.json
├─ tsconfig.json
└─ README.md
```

## 2) Backend API Code (Express + TypeScript)

Implemented endpoints:
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/checkout`
- `POST /api/midtrans/callback`

Checkout flow (`POST /api/checkout`):
1. Validate payload (name/email/phone/product/quantity)
2. Read product from DB
3. Create or update user
4. Create pending order
5. Request SNAP token from Midtrans
6. Save payment record and return token

Callback flow (`POST /api/midtrans/callback`):
1. Validate callback payload
2. Verify Midtrans `signature_key`
3. Map transaction status to internal order/payment status
4. Update order and payment records

## 3) Frontend Pages (Next.js + TypeScript)

Business-ready pages included:
- Home page with hero, business value, and featured products
- Product list page with realistic catalog and IDR pricing
- Product detail page with full description and benefits
- Checkout page with buyer form and Midtrans SNAP popup integration
- Contact page with email, phone, and address
- About page with business identity, mission, and owner info
- Terms & Conditions page
- Privacy Policy page

## 4) Midtrans Integration Code

Frontend:
- Dynamically loads Snap script from `NEXT_PUBLIC_MIDTRANS_SNAP_URL`
- Uses `window.snap.pay(token, callbacks)`
- Handles `onSuccess`, `onPending`, `onError`, and `onClose`

Backend:
- Uses `midtrans-client` Snap API to create transaction token
- Verifies callback signatures using SHA-512

## 5) Database Schema

Database uses Prisma + SQLite with these tables:
- `users`
- `products`
- `orders`
- `payments`

See full schema in `backend/prisma/schema.prisma`.

## 6) Sample Product Data

Seeded realistic products include:
- Biji Kopi Arabika Gayo Premium 1kg
- House Blend Signature 1kg
- Manual Brew Starter Kit
- Kelas Barista Dasar Online (3 Sesi)
- Mesin Espresso Home Pro 15 Bar
- Subscription Kopi Bulanan

All products include image, description, benefits, and IDR pricing.

## 7) Environment Configuration

### Backend (`backend/.env`)
Copy from `backend/.env.example`:

```env
PORT=4000
FRONTEND_URL=http://localhost:3000
DATABASE_URL="file:./dev.db"
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxxxxxxxxxxxxx
MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxxxxxxxxxxxxx
MIDTRANS_IS_PRODUCTION=false
```

### Frontend (`frontend/.env.local`)
Copy from `frontend/.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_MIDTRANS_SNAP_URL=https://app.sandbox.midtrans.com/snap/snap.js
```

## 8) Local Run Guide

From project root:

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`

## 9) Deployment Guide (Railway)

### A. Deploy Backend Service
1. Create a new Railway project and add service from `backend` folder.
2. Set service start command to:
   - Build: `npm run build`
   - Start: `npm run start`
3. Add environment variables from backend `.env`.
4. Run migration and seed as one-time commands:
   - `npm run prisma:migrate`
   - `npm run db:seed`
5. Copy backend public URL, e.g. `https://api-kopinusa.up.railway.app`.

### B. Deploy Frontend Service
1. Add second Railway service from `frontend` folder.
2. Build command: `npm run build`
3. Start command: `npm run start`
4. Set frontend env:
   - `NEXT_PUBLIC_API_URL=https://api-kopinusa.up.railway.app`
   - `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=<your-client-key>`
   - `NEXT_PUBLIC_MIDTRANS_SNAP_URL=https://app.sandbox.midtrans.com/snap/snap.js`

### C. Configure Midtrans Dashboard
1. Set Payment Notification URL:
   - `https://api-kopinusa.up.railway.app/api/midtrans/callback`
2. Use sandbox keys for testing.
3. Run end-to-end transaction tests (success, pending, failed).

## Midtrans Verification Checklist Coverage

- Active website pages: yes
- Clear product/service info: yes
- Price in IDR: yes
- Contact info: yes
- Business identity/About page: yes
- Terms & Conditions: yes
- Privacy Policy: yes
- Checkout and payment flow: yes
