# Veyra: Full-Stack E-Commerce Platform

A modern multi-category marketplace built with HTML/CSS/JS, Bootstrap, React, Node.js, Express, MongoDB, MySQL, JWT and bcrypt.

## Run it on your computer (step by step)

**You need:** Node.js 18+ and MongoDB (local) or a free MongoDB Atlas account.

### Step 1: Backend
```
cd server
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)
```
Open `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

### Step 2: Fill the database
```
npm run seed
npm run dev
```
Open http://localhost:5000, you should see `{"message":"Veyra API is running"}`.
Admin login created by the seed: `admin@shop.com` / `admin123` (change it before deploying).

### Step 3: Frontend (new terminal)
```
cd client
npm install
copy .env.example .env
npm run dev
```
Open http://localhost:5173.

### Step 4: Test the whole flow
1. Register a customer, add items, check out, see it under My orders.
2. Log out, log in as admin, open Dashboard, change the order status, add a product.
3. Try opening /admin as a customer: you get sent back home (and the API returns 403).

### Step 5: MySQL part
Open MySQL Workbench, run `server/mysql/schema.sql`, insert a few rows, then run the four practice queries at the bottom.

### Step 6: Deploy
1. **Database:** create a free cluster on MongoDB Atlas, add a database user, allow network access, copy the connection string.
2. **Backend (Render):** New Web Service, root directory `server`, build `npm install`, start `npm start`.
   Environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL, no trailing slash).
   After deploy, run the seed once from your computer with the Atlas `MONGO_URI` in `.env`.
3. **Frontend (Vercel):** import the repo, root directory `client`, framework Vite.
   Environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`.
4. Open the Vercel link and repeat the Step 4 test on the live site.

## Deliverables checklist
- Functional customer storefront and shopping bag
- Customer registration and login with JWT authentication
- Password hashing with bcrypt
- Product search, category filtering and price sorting
- MongoDB product, user and order records
- Customer order history and admin order management
- Product add/remove operations and stock updates
- Admin-only routes protected by middleware
- MySQL relational schema and JOIN/aggregate practice queries
- Environment-based frontend/backend configuration
- Render and Vercel deployment descriptors
- Customer support drawer and responsive product detail experience

## Where each topic lives
| Topic | Files |
|---|---|
| HTML / CSS / JS | `client/index.html`, `client/src/styles.css`, form validation in pages |
| Bootstrap | grid, navbar, tables and forms across `client/src/pages` |
| React (components, props, hooks, router) | `components/ProductCard.jsx`, `context/AppContext.jsx`, `App.jsx` |
| Node + Express REST API | `server/server.js`, `server/routes/*` |
| MongoDB | `server/models/*`, `server/seed.js` |
| MySQL | `server/mysql/schema.sql` |
| JWT + bcrypt | `server/routes/auth.js` |
| Custom middleware | `server/middleware/auth.js` (`protect`, `adminOnly`) |
| dotenv + deployment | `.env.example` files, Step 6 above |
