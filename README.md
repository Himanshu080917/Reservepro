# 🎟️ Reservation System

A full-stack Reservation System built with **Node.js, Express, MongoDB, React, BullMQ, Redis, Socket.IO, and JWT Authentication**.

This project demonstrates how to build a highly concurrent reservation platform that prevents overselling using queue-based processing and atomic database operations.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Role Based Access (Admin/User)

---

## User Features

- View Available Time Slots
- Book Tickets
- View My Reservations
- Cancel Reservation
- Live Capacity Updates
- Real-time Booking Notifications

---

## Admin Features

- Admin Dashboard
- Create Time Slots
- Delete Time Slots
- View All Reservations
- Live Reservation Updates
- Live Capacity Monitoring

---

## Booking System

- Queue-based booking using BullMQ
- Redis Job Queue
- Atomic Ticket Reservation
- Prevents Overselling
- Handles Concurrent Users
- Automatic Capacity Update

---

## Real-Time Features

Socket.IO is used for:

- Live Ticket Availability
- Live Reservation Updates
- Booking Success Notification
- Booking Failure Notification
- Admin Dashboard Auto Refresh

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- BullMQ
- Redis
- Socket.IO

---

## Frontend

- React
- React Router
- Axios
- Tailwind CSS
- Socket.IO Client

---

# 📁 Project Structure

```
Reservation-System/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── queue/
│   │   ├── workers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── sockets/
│   │   ├── utils/
│   │   └── index.js
│   │
│   ├── package.json
│   └── .env
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Himanshu080917/reservation-system.git

cd reservation-system
```

---

# Backend Setup

```bash
cd Backend

npm install
```

Create a `.env` file inside Backend.

Example:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

REDIS_HOST=127.0.0.1

REDIS_PORT=6379

CLIENT_URL=http://localhost:5173
```

Run backend

```bash
npm run dev
```

---

# Frontend Setup

```bash
cd Frontend

npm install

npm run dev
```

---

# Redis

Make sure Redis server is running.

Example:

```bash
redis-server
```

---

# API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

## User

| Method | Endpoint |
|---------|----------|
| GET | /api/booking/my |
| POST | /api/bookings |
| DELETE | /api/bookings/:reservationId |

---

## Admin

| Method | Endpoint |
|---------|----------|
| GET | /api/admin/dashboard |
| GET | /api/admin/timeslots |
| POST | /api/admin/timeslots |
| DELETE | /api/admin/timeslots/:id |
| GET | /api/admin/reservations |

---

# Booking Flow

```
User
   │
   ▼

Book Ticket

   │

   ▼

BullMQ Queue

   │

   ▼

Booking Worker

   │

   ▼

Atomic MongoDB Update

   │

   ▼

Reservation Created

   │

   ▼

Socket.IO

   │

   ▼

Frontend Updates Automatically
```

---

# Concurrency Handling

This project prevents overselling by:

- BullMQ Job Queue
- Redis Queue Processing
- Atomic MongoDB Updates (`findOneAndUpdate`)
- Capacity Validation
- Queue-based Reservation Processing

Even if multiple users attempt to book the last available tickets simultaneously, only valid reservations are confirmed.

---

# Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Role-Based Authorization
- IDOR Protection for Reservation Cancellation
- Input Validation
- Secure API Access

---

# Real-Time Updates

Socket.IO broadcasts:

- Ticket availability changes
- New reservations
- Reservation cancellations
- Booking success notifications
- Booking failure notifications

---

# Future Improvements

- Payment Gateway Integration
- Email Notifications
- QR Code Tickets
- Admin Analytics Dashboard
- Event Management
- Search & Filters
- Pagination
- Docker Support
- Kubernetes Deployment
- CI/CD Pipeline
- Unit & Integration Testing

---

# Screenshots

You can add screenshots here.

Example:

```
screenshots/

login.png

dashboard.png

booking.png

admin.png
```

---

# Author

**Himanshu Tyagi**

GitHub:
https://github.com/Himanshu080917


---

# License

This project is developed for educational purposes and technical assessment.
