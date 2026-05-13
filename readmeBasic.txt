# PROJECT TITLE
Build a Production-Ready Full Stack Mobile Application for Online Home Chef Booking Service

---

# PROJECT OVERVIEW

Create a complete production-ready mobile application where users can book professional chefs to visit their homes and cook meals according to their requirements.

The platform should solve real-life problems for:
- working professionals
- students
- elderly people
- families
- people who do not know cooking
- users who are tired or busy
- users who want healthy homemade food

The application should provide:
- real-time chef booking
- secure payments
- live tracking
- scheduling
- ratings and reviews
- chef verification
- admin management system

The platform should work similarly to:
- Urban Company
- Swiggy/Zomato service booking model
- Uber booking experience

But specifically for:
"At-home cooking services by professional chefs."

---

# TECH STACK

## Frontend Mobile Application
- React Native
- React Navigation
- Redux Toolkit
- Axios
- React Hook Form
- React Native Paper
- Socket.IO Client
- Firebase Notifications
- Google Maps

---

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Socket.IO
- Cloudinary
- Multer
- Razorpay/Stripe Payment Integration

---

## Database
- MongoDB Atlas

---

## Deployment
- Backend: AWS / Render / Railway
- Frontend: Android + iOS
- Database: MongoDB Atlas
- Media Storage: Cloudinary

---

# APPLICATION MODULES

The system should contain 4 major modules:

1. User Application
2. Chef Application
3. Admin Panel
4. Backend APIs

---

# USER APPLICATION FEATURES

## Authentication
- User Registration
- User Login
- JWT Authentication
- OTP Verification
- Forgot Password
- Refresh Token System
- Secure Session Management

---

## User Profile
- Edit profile
- Upload profile image
- Manage addresses
- Save favorite chefs
- View order history

---

## Chef Discovery
- Browse chefs
- Search chefs
- Filter by:
  - cuisine
  - ratings
  - experience
  - availability
  - price
  - distance
- View chef profile
- View chef reviews

---

## Booking System
- Select chef
- Select dishes
- Select cooking duration
- Instant booking
- Scheduled booking
- Add cooking instructions
- Select number of people
- Add kitchen notes

---

## Payment System
- Online payment
- Razorpay integration
- Stripe integration
- Wallet support
- Coupon system
- Invoice generation

---

## Real-Time Features
- Live chef tracking
- Booking status updates
- Live notifications
- In-app chat
- Push notifications

---

## Reviews & Ratings
- Give ratings
- Add reviews
- Upload food images
- Report issues

---

# CHEF APPLICATION FEATURES

## Chef Registration
- Signup/Login
- Upload identity proof
- Upload certificates
- Upload profile image
- Add bio

---

## Chef Profile Management
- Cuisine specialization
- Experience
- Pricing
- Availability schedule
- Service areas

---

## Booking Management
- Accept booking
- Reject booking
- Start cooking session
- Complete booking
- Navigation support

---

## Earnings Dashboard
- Total earnings
- Weekly earnings
- Monthly reports
- Withdrawal system

---

# ADMIN PANEL FEATURES

## Dashboard
- Total users
- Total chefs
- Active bookings
- Revenue analytics
- Performance analytics

---

## Chef Verification
- Approve chef
- Reject chef
- Verify documents
- Suspend chef

---

## User Management
- Manage users
- Block/unblock users
- Handle complaints

---

## Booking Management
- View all bookings
- Manage disputes
- Refund management

---

## Analytics
- Revenue charts
- Booking analytics
- City-wise reports
- User growth reports

---

# APPLICATION FLOW

## USER FLOW

1. User installs app
2. User registers/login
3. User selects location
4. User browses chefs
5. User selects chef
6. User selects dishes
7. User selects date/time
8. User confirms booking
9. User makes payment
10. Chef receives request
11. Chef accepts booking
12. User tracks chef live
13. Chef arrives and cooks
14. Booking completed
15. User gives rating/review

---

## CHEF FLOW

1. Chef registers
2. Admin verifies chef
3. Chef sets availability
4. Chef receives booking
5. Chef accepts/rejects
6. Chef navigates to home
7. Cooking completed
8. Payment settled

---

# DATABASE DESIGN

Create optimized scalable MongoDB schemas.

---

## USERS COLLECTION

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