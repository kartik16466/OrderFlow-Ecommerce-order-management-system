# OrderFlow - E-commerce Order Management System

A premium, full-stack SaaS application for managing e-commerce orders, inventory, and users.

 Website Link - https://ecommerce-order-management-system.vercel.app/

## 🌟 Features
- **Premium Light UI:** Clean, modern interface with soft shadows, dynamic gradients, and lots of whitespace.
- **Smooth Animations:** Integrated with Framer Motion for elegant page transitions, scroll reveals, and micro-interactions.
- **Full Auth Flow:** JWT-based registration, login, and role-based access control.
- **Order Lifecycle Management:** Track orders from Placed → Processing → Shipped → Delivered.
- **Real-time Inventory:** Automatic stock deduction when orders are placed.

## 🛠 Tech Stack
- **Frontend**: React (Vite), Framer Motion, Axios, Vanilla CSS (OrderFlow Design System)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JSON Web Tokens (JWT) & bcrypt

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
3. **Configure Environment**
   Rename `backend/.env.example` to `backend/.env` and add your MongoDB Atlas URI.
4. **Start Backend Server**
   ```bash
   node server.js
   ```
5. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
  

## 📂 Architecture
The project follows a strict MVC pattern on the backend and a modular component-based architecture on the frontend. The UI design tokens are centrally managed in `frontend/src/styles/index.css`.

See `docs/API.md` for full API endpoint documentation.
