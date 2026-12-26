# Inventory Management Dashboard

A full-stack inventory and order management application designed for e-commerce operations.

Built with React, Node.js, Express, and PostgreSQL, this application provides product management, inventory monitoring, order tracking, and role-based access control through an intuitive dashboard.

## Features

### Dashboard
- Overview of key business metrics
- Sales overview charts
- Order status statistics
- Recent orders and low-stock information

### Product Management
- Create, view, update, and delete products
- Search products
- Filter products by stock status
- View individual product details

### Inventory Management
- Monitor product quantities
- Identify low-stock products

### Order Management
- View customer orders
- Filter orders by status
- Update order statuses

### Authentication & Authorization
- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (Admin and Staff)
- Protected frontend routes and backend API endpoints

## Tech Stack

**Frontend**
- React
- Vite
- React Router
- Recharts
- React Context API
- CSS Modules

**Backend**
- Node.js
- Express.js
- PostgreSQL
- JSON Web Token (JWT)
- bcrypt

## Project Structure

```text
inventory-management/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   └── ...
├── server/
│   ├── auth.js
│   ├── authMiddleware.js
│   ├── db.js
│   ├── index.js
│   └── ...
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Node.js
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/mahdisamanbari/inventory-management.git
cd inventory-management
```

### 2. Install dependencies

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd server
npm install
cd ..
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000
```

Create a `.env` file inside the `server` directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=inventory_management
JWT_SECRET=your_secure_secret
```

Use your own PostgreSQL credentials and a strong JWT secret.

**Never commit `.env` files or expose credentials.**

### 4. Set up the database

Create a PostgreSQL database named `inventory_management`.

Create the required tables:
- `products`
- `orders`
- `users`

The database schema must match the application's SQL queries.

### 5. Run the application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a separate terminal, from the project root:

```bash
npm run dev
```

The frontend and backend run separately during local development.

## User Roles

| Feature | Admin | Staff |
|---|---|---|
| View Products | Yes | Yes |
| Add Products | Yes | No |
| Edit Products | Yes | No |
| Delete Products | Yes | No |
| View Orders | Yes | Yes |
| Update Order Status | Yes | Yes |

Newly registered users receive the default Staff role.

## Screenshots

### Dashboard

![Dashboard - Overview](docs/screenshots/dashboard1.png)

![Dashboard - Analytics](docs/screenshots/dashboard2.png)

![Dashboard - Orders and Inventory](docs/screenshots/dashboard3.png)

### Product Management

![Products](docs/screenshots/products.png)

### Inventory Management

![Inventory](docs/screenshots/inventory.png)

### Order Management

![Orders](docs/screenshots/orders.png)

### Authentication

![Login](docs/screenshots/login.png)

## Live Demo

Coming soon.

## Future Improvements

- Automated testing
- External API integrations
- AI-powered features

## Author

GitHub: [mahdisamanbari](https://github.com/mahdisamanbari)