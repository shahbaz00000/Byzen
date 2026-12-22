# 🛍️ Byzen — Full-Stack E-Commerce Platform

A MERN e-commerce application with separate **seller** and **customer** experiences, JWT authentication with refresh-token rotation, and Cloudinary image uploads.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

> **Status:** Active development. Authentication, catalog, search, category filtering, cart and addresses are built; order placement is in progress.

## 📸 Screenshots

### Home
![Byzen home page with hero banner, category sidebar and product grid](screenshots/home.png)

### Product Catalog
![Product grid with category filter](screenshots/products.png)

### Shopping Cart
![Shopping cart with order summary](screenshots/cart.png)

### Saved Addresses
![Saved addresses page](screenshots/addresses.png)

## ✨ Features

**Authentication and authorization**
- Register and log in as a customer or seller
- Passwords hashed with bcrypt
- Access and refresh JWTs in `httpOnly` cookies
- Refresh-token rotation, with only a SHA-256 hash of the token stored in the database
- Role-based middleware for protected routes

**Seller**
- Create products with up to 5 images (5 MB each), stored on Cloudinary
- Create product categories
- Product management REST API with pagination

**Product discovery**
- 🔍 Search by product name, description, brand or SKU (case-insensitive)
- 🗂️ Filter by category from the sidebar
- Combine search and category filter; both are kept in the URL, so results can be shared or bookmarked

**Cart and checkout**
- Add products to the cart with stock validation
- View cart items and subtotal
- Save delivery addresses with mobile number and PIN code validation
- Payment method selection screen (order placement in progress)

**API hygiene**
- Rate limiting (100 requests per 15 minutes)
- CORS restricted to the frontend origin
- Request logging with Morgan

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Redux Toolkit, React Router, Tailwind CSS, Lucide |
| Backend | Node.js, Express 5, Multer |
| Database | MongoDB, Mongoose |
| Auth | JSON Web Tokens, bcryptjs |
| Media | Cloudinary |

## 🏗️ Architecture

```
React + Redux Toolkit  ──HTTP + cookies──▶  Express REST API  ──▶  MongoDB
                                                   │
                                                   └──▶  Cloudinary (images)
```

## 📁 Project Structure

```
byzen/
├── backend/
│   ├── config/         # Database, Cloudinary, sample data
│   ├── controllers/    # auth, customer, seller
│   ├── middlewares/    # auth, upload, error handling
│   ├── models/         # User, Product, Category, Cart, Address, Order
│   ├── routes/
│   ├── services/       # Cloudinary upload
│   ├── utils/          # tokens, cookies, password hashing
│   └── app.js
└── frontend/
    └── src/
        ├── components/
        ├── hooks/
        ├── pages/      # auth, customer, seller
        ├── services/   # API calls
        └── stores/     # Redux store
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- MongoDB running locally on port `27017`
- A Cloudinary account

### 1. Clone

```bash
git clone https://github.com/shahbaz00000/Byzen.git
cd Byzen
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=3000
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev
```

The app connects to `mongodb://127.0.0.1:27017/byzen`.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## 🔌 API Reference

Base URL: `http://localhost:3000/api/v1`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Create an account |
| POST | `/auth/login` | Public | Log in |
| POST | `/auth/refresh-access-token` | Refresh cookie | Rotate tokens |
| POST | `/auth/logout` | Authenticated | Log out |
| GET | `/customer/products?search=&category=` | Public | List products |
| GET | `/customer/products/:id` | Public | Product details |
| POST | `/seller/products/create` | Seller | Create a product |
| GET | `/seller/products?page=&limit=` | Seller | Paginated product list |
| GET | `/seller/products/:id` | Seller | Product details |
| PUT | `/seller/products/:id` | Seller | Update a product |
| DELETE | `/seller/products/:id` | Seller | Delete a product |
| GET | `/customer/cart` | Customer | View cart |
| POST | `/customer/cart/:productId` | Customer | Add to cart |
| DELETE | `/customer/cart/:productId` | Customer | Remove from cart |
| GET | `/customer/address` | Customer | List addresses |
| POST | `/customer/address` | Customer | Add an address |
| PUT | `/customer/address/:addressId` | Customer | Update an address |
| DELETE | `/customer/address/:addressId` | Customer | Delete an address |
| POST | `/seller/create-category` | Public | Create a category |
| GET | `/seller/categories` | Public | List categories |

**Search and filter example**

```
GET /api/v1/customer/products?search=jacket&category=<categoryId>
```

## 🗺️ Roadmap

- [x] Search and category filtering
- [x] Shopping cart and saved addresses
- [ ] Order placement and order history
- [ ] Quantity update and remove buttons in the cart UI
- [ ] Protect category creation with seller authorization
- [ ] Limit seller product access to the owner
- [ ] Move the database URI and API base URL to environment variables
- [ ] Payment gateway integration
- [ ] Automated tests, Docker, and CI/CD

## 👤 Author

**Md Shahbaz Mokarram**
[GitHub](https://github.com/shahbaz00000) · mdshahbazmokarram2@gmail.com
