# Home Chef Booking Application

Build a production-ready full-stack mobile application where users can book professional chefs to visit their homes and cook meals according to their requirements.

The application solves real-life problems for:
- Working professionals
- Students
- Families
- Elderly people
- Users who do not know cooking
- Users who are tired or busy
- Users who want healthy homemade food

The platform works similarly to:
- Urban Company
- Swiggy/Zomato service booking model
- Uber-like booking experience

But specifically focused on:
"At-home cooking services by professional chefs."

---

# Tech Stack

## Frontend
- React Native
- Redux Toolkit
- React Navigation
- Axios
- React Native Paper
- React Hook Form
- Socket.IO Client
- Firebase Cloud Messaging
- Google Maps

---

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO
- Cloudinary
- Multer
- Razorpay / Stripe

---

# Database Collections

# Users Collection

```js
{
  _id,
  name,
  email,
  phone,
  password,
  profileImage,
  addresses: [],
  favoriteChefs: [],
  role,
  isVerified,
  createdAt,
  updatedAt
}
```

---

# Chefs Collection

```js
{
  _id,
  name,
  email,
  phone,
  password,
  profileImage,
  bio,
  cuisines: [],
  experience,
  pricing,
  ratings,
  totalReviews,
  availability,
  serviceAreas,
  documents: [],
  currentLocation,
  earnings,
  isVerified,
  createdAt,
  updatedAt
}
```

---

# Bookings Collection

```js
{
  _id,
  userId,
  chefId,
  dishes: [],
  cookingInstructions,
  bookingType,
  bookingDate,
  bookingTime,
  duration,
  numberOfPeople,
  totalAmount,
  paymentStatus,
  bookingStatus,
  liveLocation,
  createdAt,
  updatedAt
}
```

---

# Payments Collection

```js
{
  _id,
  bookingId,
  userId,
  chefId,
  amount,
  paymentMethod,
  transactionId,
  paymentStatus,
  refundStatus,
  createdAt
}
```

---

# Reviews Collection

```js
{
  _id,
  bookingId,
  userId,
  chefId,
  rating,
  review,
  images: [],
  createdAt
}
```

---

# Backend Requirements

Build scalable backend using:
- Node.js
- Express.js
- MongoDB

Architecture Requirements:
- MVC Architecture
- Clean Architecture
- Service Layer Pattern
- Repository Pattern
- Centralized Error Handling
- Validation Middleware
- Environment-based Configurations

---

# Backend Folder Structure

```bash
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── repositories/
│   ├── models/
│   ├── validations/
│   ├── sockets/
│   ├── utils/
│   ├── uploads/
│   ├── constants/
│   ├── helpers/
│   ├── jobs/
│   ├── cron/
│   ├── logs/
│   ├── docs/
│   └── app.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# Frontend Requirements

Build production-ready React Native mobile application using:
- scalable architecture
- reusable components
- optimized performance
- responsive design
- proper state management

---

# React Native Folder Structure

```bash
mobile/
│
├── src/
│   ├── screens/
│   ├── components/
│   ├── navigation/
│   ├── redux/
│   ├── hooks/
│   ├── services/
│   ├── api/
│   ├── utils/
│   ├── constants/
│   ├── assets/
│   ├── theme/
│   ├── validations/
│   ├── animations/
│   ├── contexts/
│   ├── localization/
│   └── sockets/
│
├── App.js
├── package.json
└── README.md
```

---

# Required APIs

# Authentication APIs

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/send-otp
POST /api/auth/verify-otp
POST /api/auth/forgot-password
POST /api/auth/reset-password
POST /api/auth/refresh-token
POST /api/auth/logout
```

---

# User APIs

```http
GET /api/users/profile
PUT /api/users/update-profile
POST /api/users/upload-image
GET /api/users/bookings
GET /api/users/favorites
POST /api/users/add-favorite
DELETE /api/users/remove-favorite
```

---

# Chef APIs

```http
POST /api/chefs/register
GET /api/chefs
GET /api/chefs/:id
PUT /api/chefs/update-profile
PATCH /api/chefs/update-availability
GET /api/chefs/bookings
GET /api/chefs/earnings
```

---

# Booking APIs

```http
POST /api/bookings/create
GET /api/bookings/user
GET /api/bookings/chef
GET /api/bookings/:id
PATCH /api/bookings/status
PATCH /api/bookings/cancel
PATCH /api/bookings/start
PATCH /api/bookings/complete
```

---

# Payment APIs

```http
POST /api/payments/create-order
POST /api/payments/verify
POST /api/payments/refund
GET /api/payments/history
```

---

# Review APIs

```http
POST /api/reviews/create
GET /api/reviews/chef/:id
DELETE /api/reviews/:id
```

---

# Real-Time Features

Implement using Socket.IO.

Features:
- Live chef location tracking
- Booking status updates
- Real-time notifications
- In-app chat system
- Booking alerts
- Chef arrival notifications
- Live ETA updates

---

# Security Requirements

Implement:
- JWT Authentication
- Refresh Tokens
- Password Hashing using bcrypt
- Rate Limiting
- Helmet Security
- CORS Protection
- Input Validation
- MongoDB Injection Protection
- XSS Protection
- API Sanitization
- Secure Environment Variables
- Role-Based Access Control (RBAC)

---

# Payment Integration

Integrate:
- Razorpay for India
- Stripe for international payments

Features:
- Online payments
- Payment verification
- Refund system
- Secure transactions
- Invoice generation
- Payment history

---

# Push Notifications

Use Firebase Cloud Messaging (FCM).

Notifications for:
- Booking accepted
- Chef arrived
- Booking started
- Booking completed
- Payment success
- Promotions & offers

---

# Google Maps Features

Implement:
- Live tracking
- Route navigation
- Nearby chefs
- Distance calculation
- ETA estimation
- Service area selection
- Address autocomplete

---

# Image & File Uploads

Use:
- Cloudinary
- Multer

Support uploads for:
- Profile images
- Chef documents
- Certificates
- Food images
- Review images

---

# Admin Panel Requirements

Build responsive admin dashboard using ReactJS.

Features:
- Dashboard analytics
- User management
- Chef verification
- Booking management
- Revenue analytics
- Refund management
- Complaint management
- Reports and charts

---

# UI/UX Requirements

Create:
- Modern UI
- Premium design
- Smooth animations
- Responsive layouts
- Clean user experience
- Dark/Light mode support
- Skeleton loaders
- Reusable UI components

Use:
- React Native Paper
- Lottie animations

---

# Performance Optimization

Implement:
- Lazy loading
- Pagination
- Caching
- Optimized image loading
- FlatList optimization
- Debouncing
- API optimization
- Efficient Redux state management

---

# Testing Requirements

Implement:
- Unit testing
- Integration testing
- API testing
- Frontend testing

Use:
- Jest
- Supertest

---

# Deployment Requirements

Deploy:
- Backend on AWS / Render / Railway
- MongoDB Atlas database
- Cloudinary media storage
- Production environment variables
- SSL HTTPS support

---

# CI/CD

Implement:
- GitHub Actions
- Automatic deployment pipeline
- Environment management
- Build validation
- Production deployment workflow

---

# Coding Requirements

Generate:
- Clean code
- Scalable architecture
- Reusable components
- Proper comments
- Async/await usage
- Centralized response handling
- Proper validations
- Error handling middleware
- Production-ready structure

Follow:
- Industry best practices
- SOLID principles
- Secure coding standards

---

# Documentation Requirements

Generate:
- Complete README.md
- API documentation
- Setup guide
- Deployment guide
- Environment variables guide
- Postman collection
- Architecture documentation

---

# Final Requirement

Generate the complete production-ready application step-by-step including:

- Backend implementation
- Frontend implementation
- Authentication system
- Database setup
- Redux setup
- API integrations
- Socket.IO implementation
- Payment integration
- Firebase notifications
- Google Maps integration
- Admin dashboard
- Deployment process
- CI/CD setup
- Testing implementation

The application should follow:
- Industry best practices
- Scalable architecture
- Secure coding standards
- Production-level folder structure
- Modern UI/UX standards

Generate complete code with proper explanation for every module and feature.