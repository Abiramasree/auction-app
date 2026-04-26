# 🔥 Auction Store

A full-stack real-time auction web application built with React, Node.js, Express, MongoDB, and Socket.io.

## 🚀 Features

- 🔐 User Authentication (Register/Login with JWT)
- 👤 Role-based Access Control (Buyer / Seller / Admin)
- ➕ Create & Manage Auction Listings
- ⏱️ Auction Timer with Auto Winner Selection
- 🔴 Real-time Bidding using Socket.io
- 💰 Bid Validation
- 👑 Admin Dashboard
- 📊 View All Users & Auctions
- 🎨 Beautiful Responsive UI

## 🛠️ Technologies Used

### Frontend
- React.js
- Axios
- Socket.io-client
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB and Mongoose
- Socket.io
- JWT (JSON Web Token)
- bcryptjs

## 📁 Project Structure

auction-app/
├── client/
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
│
└── server/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── userController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── User.js
    │   └── Product.js
    ├── routes/
    │   ├── userRoutes.js
    │   └── productRoutes.js
    └── server.js

## ⚙️ Setup Instructions

### 1. Clone the repository

git clone https:[//github.com/YOURUSERNAME/auction-app.git](https://github.com/Abiramasree/auction-app)
cd auction-app

### 2. Setup Backend

cd server
npm install

Create .env file in server folder:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000

Run server:

node server.js

### 3. Setup Frontend

cd client
npm install
npm start

## 👤 User Roles

Buyer  - Browse auctions, Place bids
Seller - Add products, Delete own products
Admin  - Full access, Admin dashboard

## 🔴 Real-time Features

- Live bid updates using Socket.io
- All users see bid changes instantly
- Auction timer countdown
- Auto winner declaration when timer ends

## 📱 How to Use

1. Register as Buyer or Seller
2. Seller adds a product with starting price and duration
3. Buyers place bids in real time
4. When timer ends highest bidder wins automatically
5. Admin can monitor all users and auctions from dashboard

## 🧰 API Endpoints

### Users
POST /api/users/register - Register new user
POST /api/users/login    - Login user
GET  /api/users/all      - Get all users (admin only)

### Products
GET    /api/products         - Get all products
POST   /api/products         - Create product (seller/admin)
POST   /api/products/:id/bid - Place bid (buyer)
DELETE /api/products/:id     - Delete product (seller/admin)

## 💡 Key Concepts Learned

- Full Stack Development
- REST API Design
- Real-Time Systems using Socket.io
- Authentication and Authorization with JWT
- Database Design with MongoDB
- Role-based Access Control
- Event-driven Architecture

## 👨‍💻 Developed By

Abiramasree.K
Full Stack Developer

## 📄 License

This project is for educational purposes.

---
⭐ Star this repo if you found it helpful!
