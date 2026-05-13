# Quick Start Guide

Get the Chef Booking Application running in 5 minutes!

## Prerequisites
- Node.js v16+
- npm or yarn
- Git
- MongoDB Atlas account (free tier available)

## Step 1: Clone & Setup Backend (2 min)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env - Essential variables:
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/chef-booking
JWT_SECRET=your-secret-key-here
PORT=5000

# Start backend
npm run dev
```

✅ Backend running on http://localhost:5000

## Step 2: Setup Mobile App (2 min)

```bash
# Navigate to mobile
cd ../mobile

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env
REACT_APP_API_URL=http://localhost:5000/api

# Start app
npm start
# Press 'w' for web, 'i' for iOS, 'a' for Android
```

✅ Mobile app ready!

## Step 3: Setup Admin Dashboard (1 min)

```bash
# Navigate to admin
cd ../admin

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start admin
npm start
```

✅ Admin dashboard running on http://localhost:3000

## Default Admin Account

```
Email: admin@chefbooking.com
Password: Admin@123
```

## Testing the Application

### 1. Test API
```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "Password@123"
  }'
```

### 2. Test Mobile App
- Open mobile app
- Register new account
- View dashboard

### 3. Test Admin Panel
- Open http://localhost:3000/login
- Login with admin credentials
- View dashboard

## Project Structure

```
chef-booking/
├── backend/           → Node.js API (port 5000)
├── mobile/            → React Native app
├── admin/             → React.js dashboard (port 3000)
├── README.md          → Main documentation
├── DEPLOYMENT.md      → Production deployment guide
└── .env files         → Configuration files
```

## Key Files to Modify

### Backend
- `backend/.env` - Environment variables
- `backend/src/models/` - Database schemas
- `backend/src/routes/` - API endpoints

### Mobile
- `mobile/.env` - Configuration
- `mobile/src/screens/` - Screens
- `mobile/src/redux/` - State management

### Admin
- `admin/.env` - Configuration
- `admin/src/pages/` - Pages
- `admin/src/api/` - API calls

## Common Commands

### Backend
```bash
npm run dev      # Development mode
npm start        # Production
npm test         # Run tests
npm run lint     # Lint code
```

### Mobile
```bash
npm start        # Start Expo
npm run android  # Run on Android
npm run ios      # Run on iOS
```

### Admin
```bash
npm start        # Development
npm run build    # Production build
npm test         # Run tests
```

## Environment Variables Needed

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
JWT_REFRESH_SECRET=your_refresh_secret
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
STRIPE_SECRET_KEY=your_key
FIREBASE_API_KEY=your_key
GOOGLE_MAPS_API_KEY=your_key
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Mobile (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_GOOGLE_MAPS_API_KEY=your_key
REACT_APP_RAZORPAY_KEY_ID=your_key
```

### Admin (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Troubleshooting

### Backend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check if port 5000 is in use
lsof -i :5000

# Kill process using port 5000
kill -9 <PID>
```

### Mobile app shows blank screen
```bash
# Clear cache
npm cache clean --force

# Reinstall
rm -rf node_modules
npm install

# Restart Expo
npm start
```

### Admin dashboard shows error
```bash
# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

# Check console for errors
# Right-click → Inspect → Console
```

### Database connection error
```
Verify:
1. MongoDB URI is correct
2. IP is whitelisted in MongoDB Atlas
3. Username/password are correct
4. Network connectivity
```

## Next Steps

1. **Setup Payment Gateway**
   - Get Razorpay/Stripe API keys
   - Add to .env files
   - Test payment flow

2. **Configure Firebase**
   - Create Firebase project
   - Setup Cloud Messaging
   - Add credentials

3. **Setup Google Maps**
   - Get API key
   - Enable required APIs
   - Add to .env

4. **Connect Cloudinary**
   - Create account
   - Get credentials
   - Setup file uploads

5. **Deploy to Production**
   - See DEPLOYMENT.md
   - Choose hosting platform
   - Configure domain

## Testing Credentials

### Test User
```
Email: user@example.com
Password: Password@123
```

### Test Chef
```
Email: chef@example.com
Password: Password@123
```

### Test Admin
```
Email: admin@chefbooking.com
Password: Admin@123
```

## Performance Tips

- Use Redux DevTools for debugging
- Enable source maps in production
- Optimize images
- Setup CDN for static files
- Use database indexes

## API Documentation

See full API docs: [Backend README](./backend/README.md)

Common endpoints:
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/bookings
GET    /api/bookings/user
PATCH  /api/bookings/:id/accept
```

## Mobile Testing

### Android
```bash
npm run android
# or
expo run:android
```

### iOS
```bash
npm run ios
# Requires macOS with Xcode
```

### Web
```bash
npm start
# Press 'w'
```

## Support

- 📧 Email: support@chefbooking.com
- 📚 Docs: See README.md files
- 🐛 Issues: Check troubleshooting section

## Success Checklist

- [ ] Backend running on port 5000
- [ ] Mobile app starting successfully
- [ ] Admin dashboard accessible
- [ ] Can register new user
- [ ] Can view dashboard
- [ ] API returning data
- [ ] No console errors

## You're Ready! 🎉

Your Chef Booking Application is now running locally. Start building and customizing!

For production deployment, see DEPLOYMENT.md

---

**Questions?** Check the main README.md for detailed information.
**Found an issue?** Check the troubleshooting section above.
