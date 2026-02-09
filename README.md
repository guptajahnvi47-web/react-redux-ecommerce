# E-Commerce Application

A full-featured React e-commerce application built with Redux Toolkit, TypeScript, and Material-UI.

## Features

- ✅ User Authentication with JWT token storage
- ✅ Product listing with category filters
- ✅ Pagination for products
- ✅ Shopping cart functionality
- ✅ Checkout page with cart management
- ✅ Responsive design with Material-UI
- ✅ Protected routes
- ✅ Redux state management

## Tech Stack

- **React 19** with TypeScript
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Material-UI (MUI)** for UI components
- **Axios** for API calls
- **DummyJSON API** for authentication and products

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/guptajahnvi47-web/ecommerce-app.git
cd ecommerce-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### Login

Use the following demo credentials to login:
- **Username:** `kminchelle`
- **Password:** `0lelplR`

Or use any valid credentials from [DummyJSON Users API](https://dummyjson.com/users).

### Features Overview

1. **Login Page**: Authenticate using DummyJSON auth API
2. **Home Page**: Browse products with category filters and pagination
3. **Shopping Cart**: Add products to cart, view cart count in navbar
4. **Checkout Page**: Review cart items, update quantities, and complete purchase

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation bar with cart count
│   └── ProtectedRoute.tsx   # Route protection component
├── features/
│   ├── auth/
│   │   └── authSlice.ts     # Authentication state management
│   ├── products/
│   │   └── productsSlice.ts # Products state management
│   └── cart/
│       └── cartSlice.ts     # Cart state management
├── pages/
│   ├── LoginPage.tsx        # Login page
│   ├── HomePage.tsx         # Products listing page
│   └── CheckoutPage.tsx     # Checkout page
├── store.ts                 # Redux store configuration
└── App.tsx                  # Main app component with routing
```

## API Integration

- **Authentication**: `https://dummyjson.com/auth/login`
- **Products**: `https://dummyjson.com/products`
- **Categories**: `https://dummyjson.com/products/categories`

## Implementation Details

### State Management

The application uses Redux Toolkit with three main slices:
- **Auth Slice**: Manages user authentication, token storage, and login/logout
- **Products Slice**: Handles product fetching, filtering, and pagination
- **Cart Slice**: Manages cart items, quantities, and cart operations

### Authentication Flow

1. User enters credentials on login page
2. API call to DummyJSON auth endpoint
3. JWT token and user data stored in localStorage
4. Protected routes check for token presence
5. Logout clears token and redirects to login

### Cart Functionality

- Add products to cart from home page
- Cart count displayed in navbar badge
- Update quantities on checkout page
- Remove items from cart
- Calculate total price dynamically

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Notes

- JWT tokens are stored in localStorage
- Cart state is managed in Redux (not persisted)
- Product images are loaded from DummyJSON API
- All API calls use DummyJSON public endpoints

## License

This project was created as an interview assessment task.
