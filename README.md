# MERN Product Inventory System

A production-ready Product Inventory System built using the MERN stack (MongoDB, Express, React, Node.js) with server-side pagination, category seeding, multi-select filtering, debounced search, soft deletion, and a responsive glassmorphic dark UI.

---

## 🚀 Key Features

* **Category Seeding**: Pre-loaded categories (`Electronics`, `Fashion`, `Sports`, `Books`, `Furniture`, `Home`, `Gaming`) via a database seeder script.
* **Product Management**: Create new products with client-side and server-side checks. Duplicate product names are blocked.
* **Soft Delete (`isDeleted`)**: Products are soft-deleted from the user's view, preventing accidental loss of data.
* **Advanced Query Engine**: Server-side numbered pagination, debounced text search, and category matching using the MongoDB `$in` operator.
* **High Performance**:
  * Optimized DB reads using Mongoose `.lean()`.
  * Indexes on `name` (unique, text index) and `categories` (objectId references).
  * Population limits targeting only category names.
* **Uniform API Responses**: Standardized JSON response wrapper formatting payloads and metadata (`meta.message`, `meta.success`, `meta.status`, `data`).
* **Optimistic UI Updates**: React Query mutates and deletes table entries instantly, rolling back state automatically on network failure.
* **Responsive Dark UI**: Sleek dashboard styled with custom CSS variables and Ant Design's `darkAlgorithm` + custom Indigo tokens.

---

## 🛠️ Tech Stack

### Backend
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: MongoDB (Mongoose ODM)
* **Validations**: Zod (Custom validation middleware)
* **Security & Logging**: Helmet, Cors, Morgan
* **Utilities**: Dotenv, Nodemon

### Frontend
* **Build Tool**: React.js (via Vite)
* **State Management & Fetching**: TanStack React Query (v5)
* **Form Handling**: React Hook Form
* **Client Validation**: Zod (via `@hookform/resolvers`)
* **Styling & UI**: Ant Design (with native dark theme), Custom CSS variables

---

## 📂 Project Structure

```
product-inventory/
├── backend/
│   ├── src/
│   │   ├── config/             # DB connection pool configuration
│   │   ├── models/             # Mongoose Schemas (Product, Category)
│   │   ├── controllers/        # Request handling and Zod validators
│   │   ├── routes/             # Express Route Registrations
│   │   ├── middlewares/        # validate.js, errorHandler.js
│   │   ├── services/           # Product CRUD & DB operations
│   │   ├── seed/               # categorySeeder.js
│   │   ├── utils/              # generalResponse.js response helper
│   │   ├── app.js              # Express app middleware registry
│   │   └── server.js           # Server bootloader
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/                # Axios instances & API requests
│   │   ├── components/         # ProductForm, ProductTable, SearchBar, Filters
│   │   ├── hooks/              # useProducts custom hook (React Query)
│   │   ├── pages/              # ProductList orchestration page
│   │   ├── App.jsx             # Providers & Theme Configuration
│   │   ├── main.jsx            # App mountpoint
│   │   └── index.css           # Global design foundation & media queries
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── package.json                # Root package for script orchestration
```

---

## ⚙️ Setup and Installation

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+)
* [MongoDB](https://www.mongodb.com/) (Running locally on port `27017` or Atlas URI)

### 1. Configure the Environment
Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/product-inventory
NODE_ENV=development
```

### 2. Install Dependencies
Run from the project root:
```bash
# Install backend dependencies
npm install --prefix backend

# Install frontend dependencies
npm install --prefix frontend
```

### 3. Run the Database Seeder
Seed standard product categories into your MongoDB database:
```bash
npm run seed --prefix backend
```

---

## 🏃 Run the Application

Start both the backend server and frontend development server concurrently from the root directory:
```bash
# Starts Express server on port 5000 and Vite dev server on port 5173
npm start
```

Alternatively, run them separately in different terminals:
```bash
# Terminal 1: Run Backend
npm run backend

# Terminal 2: Run Frontend
npm run frontend
```

Navigate to **`http://localhost:5173/`** to interact with the system.

---

## 📡 API Endpoints

All responses follow the uniform format:
```json
{
  "meta": {
    "message": "User feedback message",
    "success": true,
    "status": 200
  },
  "data": { ... },
  "pagination": { ... } // (Optional: Only present in paginated endpoints)
}
```

### Categories API
* **`GET /api/categories`**: Fetch all available categories.

### Products API
* **`POST /api/products`**: Create a new product.
  * *Request Body*:
    ```json
    {
      "name": "Super Gaming Console",
      "description": "High performance 4K gaming box",
      "quantity": 12,
      "categories": ["66a2b8..."] // Array of MongoDB Category Object IDs
    }
    ```
* **`GET /api/products`**: Fetch paginated products list.
  * *Query Params*:
    * `?page=1` (Default: 1)
    * `&limit=10` (Default: 10)
    * `&search=gaming` (Case-insensitive text search)
    * `&categories=id1,id2` (Comma-separated category filter)
* **`DELETE /api/products/:id`**: Soft deletes a product.
