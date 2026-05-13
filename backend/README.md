# Backend API Documentation

## Overview
Production-ready Node.js/Express backend for Chef Booking Application with MongoDB.

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment:**
   ```bash
   cp .env.example .env
   ```

3. **Configure .env:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/chef-booking
   JWT_SECRET=your_secret_key
   ```

4. **Start server:**
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

## Project Structure

```
backend/
├── src/
│   ├── config/           # Database and configurations
│   ├── controllers/      # Request handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── middleware/      # Auth, validation, error handling
│   ├── utils/           # Helper functions
│   ├── sockets/         # Socket.IO handlers
│   └── app.js           # Express app setup
├── server.js            # Server entry point
├── package.json
└── .env
```

## Key Features

### Authentication
- JWT-based authentication
- Refresh token system
- Password reset via email
- OTP verification
- Role-based access control

### Database
- MongoDB with Mongoose
- Optimized indexes
- Geospatial queries for location-based search
- Transaction support

### Real-time
- Socket.IO for live updates
- Chef location tracking
- Booking status updates
- Real-time notifications

### Security
- CORS protection
- Rate limiting
- Input sanitization
- MongoDB injection prevention
- Password hashing with bcrypt

### Logging
- Winston logger integration
- File-based logging
- Error tracking

## API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh-token
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
POST   /api/auth/logout
```

### Users
```
GET    /api/users/profile
PUT    /api/users/profile
POST   /api/users/favorites
DELETE /api/users/favorites/:chefId
POST   /api/users/addresses
GET    /api/users (Admin)
```

### Bookings
```
POST   /api/bookings
GET    /api/bookings/user
GET    /api/bookings/chef
GET    /api/bookings/:id
PATCH  /api/bookings/:id/status
PATCH  /api/bookings/:id/accept
PATCH  /api/bookings/:id/cancel
```

## Environment Variables

Required variables in `.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://...

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_secret

# Email
SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Cloudinary
CLOUDINARY_NAME=your_name
CLOUDINARY_API_KEY=your_key

# Razorpay
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

# Firebase
FIREBASE_API_KEY=your_api_key

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

## Running the Server

### Development
```bash
npm run dev
```
Runs with nodemon for auto-reload.

### Production
```bash
npm start
```

### Testing
```bash
npm test
```

## Error Handling

The API uses centralized error handling with consistent response format:

```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400
}
```

## Response Format

Successful responses:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { }
}
```

Paginated responses:

```json
{
  "success": true,
  "message": "Success",
  "data": [ ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "pages": 10
  }
}
```

## Middleware

- **auth.js** - JWT verification
- **validation.js** - Input validation
- **errorHandler.js** - Error handling
- **upload.js** - File uploads

## Services

- **authService.js** - Authentication logic
- **userService.js** - User operations
- **bookingService.js** - Booking management

## Socket.IO Events

Client → Server:
- `join_booking` - Join booking room
- `chef_location_update` - Update chef location
- `booking_status_changed` - Status change
- `send_message` - Send chat message

Server → Client:
- `chef_location_changed` - Location update
- `status_update` - Status change
- `notification` - Push notification
- `message_received` - Chat message

## Database Models

### User
- Email, phone (unique)
- Encrypted password
- Profile information
- Addresses array
- Favorites array
- Wallet system

### Chef
- Professional details
- Cuisines, experience, pricing
- Availability schedule
- Service areas (geospatial)
- Ratings and reviews
- Bank details
- Document verification

### Booking
- User and Chef references
- Date, time, duration
- Dishes and instructions
- Location details
- Payment and booking status
- Rating and review

### Payment
- Transaction tracking
- Multiple payment methods
- Refund system
- Receipt generation

### Review
- Rating (1-5)
- Review text
- Images
- Verification status

## Deployment

### AWS Deployment
1. Create EC2 instance
2. Install Node.js
3. Setup MongoDB Atlas
4. Configure environment variables
5. Use PM2 for process management
6. Setup Nginx reverse proxy
7. Enable SSL with Let's Encrypt

### Render Deployment
1. Connect GitHub
2. Create new project
3. Add environment variables
4. Deploy

### Railway Deployment
1. Connect GitHub
2. Add MongoDB database
3. Deploy

## Monitoring

- Logs stored in `/logs` directory
- Error logs in `error.log`
- Combined logs in `combined.log`
- Log rotation enabled

## Performance Optimization

- Database indexing on frequently queried fields
- Pagination for large datasets
- Query optimization
- Caching strategies
- Connection pooling

## Security Best Practices

✅ Input validation
✅ SQL/NoSQL injection prevention
✅ XSS protection
✅ CSRF protection
✅ Rate limiting
✅ CORS configuration
✅ Secure headers with Helmet
✅ Password hashing
✅ JWT authentication
✅ Environment variable protection

## Troubleshooting

### Database Connection Issues
- Verify MongoDB URI
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes your server

### JWT Errors
- Verify JWT_SECRET is set
- Check token expiration
- Refresh token if expired

### CORS Issues
- Add frontend URL to CORS_ORIGIN
- Check header configuration

---

For detailed API documentation, see [API_DOCS.md](./docs/API.md)
