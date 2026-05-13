# Chef Booking Mobile App

Production-ready React Native mobile application for users to book chefs.

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Setup environment:**
   ```bash
   cp .env.example .env
   ```

3. **Configure .env:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SOCKET_URL=http://localhost:5000
   REACT_APP_FIREBASE_API_KEY=your_firebase_key
   REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key
   REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key
   ```

## Running the App

### Web (Expo)
```bash
npm start
# Press 'w' for web
```

### Android
```bash
npm run android
# or
expo run:android
```

### iOS
```bash
npm run ios
# or
expo run:ios
```

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   │   ├── auth/         # Authentication screens
│   │   └── app/          # App screens
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation setup
│   ├── redux/            # State management
│   │   ├── slices/       # Redux slices
│   │   └── store.js
│   ├── api/              # API clients
│   ├── services/         # Services (notifications, etc)
│   ├── utils/            # Utility functions
│   ├── theme/            # Theme configuration
│   └── constants/        # App constants
├── App.js                # App entry point
├── package.json
└── .env
```

## Key Screens

### Authentication
- **LoginScreen** - User login
- **RegisterScreen** - New user registration
- **ForgotPasswordScreen** - Password reset

### App Screens
- **HomeScreen** - Dashboard with recent bookings
- **BookingScreen** - Bookings history
- **BookingDetailsScreen** - Detailed booking view
- **ProfileScreen** - User profile
- **MapScreen** - Chef location selection

## State Management

Redux Toolkit is used for state management.

### Slices
- **authSlice** - Authentication state
- **bookingSlice** - Booking management

### Store Configuration
```javascript
const store = configureStore({
  reducer: {
    auth: authReducer,
    bookings: bookingReducer,
  },
});
```

## Navigation

### Navigation Structure
```
RootNavigator
├── AuthNavigator (if not authenticated)
│   ├── Login
│   ├── Register
│   └── ForgotPassword
└── AppNavigator (if authenticated)
    ├── HomeStack
    ├── BookingsStack
    └── ProfileTab
```

## API Integration

### API Clients
- **authAPI** - Authentication endpoints
- **bookingAPI** - Booking operations
- **userAPI** - User profile

### Axios Configuration
- Base URL configuration
- Request/response interceptors
- Token refresh logic
- Error handling

## Features Implemented

### User Features
✅ User registration and login
✅ Profile management
✅ Browse bookings
✅ View booking details
✅ Real-time notifications
✅ User preferences
✅ Favorite chefs

### Real-time Features
✅ Live location tracking
✅ Socket.IO integration
✅ Push notifications
✅ Chat messaging

### Payment Integration
✅ Razorpay integration
✅ Stripe support (framework ready)
✅ Secure payment processing
✅ Invoice generation

## Theme Configuration

Material Design theme with custom colors:
- Primary: #FF6B6B (Red)
- Secondary: #4ECDC4 (Teal)
- Background: #f5f5f5 (Light Gray)

## Redux Hooks

### Custom Hooks (if added)
```javascript
useSelector() - Access store state
useDispatch() - Dispatch actions
```

## API Integration Example

```javascript
// Using Redux async thunk
const result = await dispatch(login({ email, password }));

// Direct API call
const response = await bookingAPI.createBooking(bookingData);
```

## Error Handling

- Try-catch blocks in async functions
- Redux error state
- User-friendly error messages
- Toast notifications for errors

## Notifications

Firebase Cloud Messaging setup:
- Push notification handling
- Local notifications
- Background notifications
- Notification events

## Maps Integration

react-native-maps for:
- Location display
- Chef location tracking
- Address selection
- Route display

## Security

✅ Secure token storage
✅ Encrypted API calls
✅ HTTPS only
✅ Input validation
✅ XSS prevention

## Performance Optimization

- Lazy loading screens
- FlatList optimization
- Image caching
- Debouncing search
- Redux memoization

## Testing

```bash
npm test
```

## Building for Production

### Android
```bash
eas build --platform android --auto-submit
```

### iOS
```bash
eas build --platform ios --auto-submit
```

## Build APK/AAB

```bash
eas build --platform android
```

## Troubleshooting

### Connection Issues
- Verify API_URL is correct
- Check network connectivity
- Review CORS configuration

### Navigation Issues
- Check navigation structure
- Verify route names
- Review navigation props

### Redux Issues
- Verify store configuration
- Check action dispatching
- Review reducer logic

## Dependencies Overview

- **React Navigation** - Navigation
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **React Native Paper** - UI components
- **Firebase** - Notifications and authentication
- **Socket.IO** - Real-time features
- **React Hook Form** - Form handling

## Contributing

1. Create feature branch
2. Implement feature
3. Test thoroughly
4. Submit pull request

## Support

For issues and support, contact: support@chefbooking.com

---

**Last Updated:** May 2026
**Version:** 1.0.0
