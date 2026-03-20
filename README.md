# Ecommerce Backend API

This is a Node.js + Express + MongoDB backend for a simple ecommerce app. It supports user authentication, product management, cart operations, and order placement.

## Features

- User registration and login (JWT auth)
- Roles: user and admin (admin can manage products and view all orders/users)
- Product CRUD (admin only)
- Add to cart / get cart / remove from cart
- Place order from cart
- Order listing (admin)

## Project Structure

```
backend/
├─ config/db.js
├─ controllers/
│  ├─ authcontroller.js
│  ├─ productcontroller.js
│  ├─ addtocartcontroller.js
│  ├─ ordercontroller.js
│  ├─ usercontroller.js
├─ middleware/authMiddleware.js
├─ models/
│  ├─ Usermodel.js
│  ├─ Productmodel.js
│  ├─ Cartmodel.js
│  ├─ Ordermodel.js
├─ routes/authRoutes.js
├─ server.js

```

## Setup

1. Install dependencies

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend/` with:

```env
MONGO_URI=<your mongodb connection string>
JWT_SECRET=<your jwt secret>
PORT=5000
```

3. Start the server

```bash
npm run dev
```

Server runs on `http://localhost:5000`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/protected` - Verify token

### Products
- `POST /api/auth/add-product` (admin only, bearer token)
- `PUT /api/auth/update-product/:id` (admin only)
- `DELETE /api/auth/delete-product/:id` (admin only)
- `GET /api/auth/products` - List products

### Users (admin)
- `GET /api/auth/getallusers` - Get all users

### Cart
- `POST /api/auth/add-to-cart` - Add product to user's cart
- `GET /api/auth/cart` - Get authenticated user's cart
- `DELETE /api/auth/remove-from-cart/:productId` - Remove item from cart

### Orders
- `POST /api/auth/place-order` - Place order from cart
- `GET /api/auth/orders` (admin only) - List all orders

## Notes

- Use `Authorization: Bearer <token>` for all protected routes.
- If a cart item references a deleted product, order placement now returns a clear error.

## Quick Postman Flow

1. Register: `POST /api/auth/register` with `name`, `email`, `password`, `role` (optional: `admin` / `user`)
2. Login: `POST /api/auth/login` -> save token
3. Add product (admin only)
4. Add to cart, view cart, then place order


## Common Error Fix

If `place-order` returns `Cannot read properties of null (reading 'price')`, it means the cart has a stale product reference. Remove that item from cart and retry.
