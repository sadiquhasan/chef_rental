# Admin Dashboard

Production-ready React.js admin panel for Chef Booking Application.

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
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Running the Dashboard

### Development
```bash
npm start
```
Opens at `http://localhost:3000`

### Production Build
```bash
npm run build
npm test
```

## Project Structure

```
admin/
├── src/
│   ├── pages/            # Admin pages
│   │   ├── Dashboard.js  # Overview and stats
│   │   ├── UserManagement.js
│   │   ├── ChefManagement.js
│   │   ├── BookingManagement.js
│   │   ├── PaymentManagement.js
│   │   ├── Analytics.js
│   │   └── Login.js
│   ├── components/       # Reusable components
│   │   ├── Layout.js     # Main layout
│   │   └── Charts/       # Chart components
│   ├── redux/            # State management
│   ├── api/              # API clients
│   ├── App.js            # Main app component
│   └── index.js          # Entry point
├── package.json
└── .env
```

## Pages

### Dashboard
- Total users count
- Total chefs count
- Active bookings
- Total revenue
- Monthly analytics chart
- Revenue trends

### User Management
- List all users
- User details
- Block/Unblock users
- View user bookings
- Export user data

### Chef Management
- List all chefs
- Verification status
- Approve/Reject chefs
- View chef details
- Rating management
- Document verification

### Booking Management
- View all bookings
- Filter by status
- Booking details
- Dispute resolution
- Refund handling

### Payment Management
- Payment history
- Transaction details
- Payment verification
- Refund management
- Revenue tracking

### Analytics
- User growth charts
- Booking analytics
- Revenue analysis
- City-wise reports
- Export reports

### Login
- Admin authentication
- Role verification
- Secure login

## Features

✅ Dashboard with real-time stats
✅ User management and blocking
✅ Chef verification and approval
✅ Booking tracking and management
✅ Payment verification
✅ Revenue analytics
✅ Report generation
✅ Dispute management
✅ Data export
✅ Responsive design

## Redux Store

### Slices
- **authSlice** - Admin authentication
- **userSlice** - User management (if added)
- **adminSlice** - Admin operations

### Store Setup
```javascript
const store = configureStore({
  reducer: {
    auth: authReducer,
    // Add more reducers
  },
});
```

## Material-UI Components

- **AppBar** - Header
- **Drawer** - Sidebar navigation
- **Card** - Content containers
- **Table** - Data tables
- **Button** - Actions
- **TextField** - Inputs
- **Dialog** - Modals

## Recharts for Analytics

```javascript
- BarChart
- LineChart
- PieChart
- AreaChart
- Tooltip, Legend, CartesianGrid
```

## API Integration

### Admin API Endpoints

```javascript
// Dashboard
GET /admin/dashboard

// Users
GET /admin/users
PATCH /admin/users/:id/block
PATCH /admin/users/:id/unblock

// Chefs
GET /admin/chefs
PATCH /admin/chefs/:id/approve
PATCH /admin/chefs/:id/reject

// Bookings
GET /admin/bookings

// Payments
GET /admin/payments
POST /admin/payments/:id/refund
```

## Authentication

Token-based authentication:
- Login with email and password
- Admin role verification
- Token stored in localStorage
- Token refresh on expiry
- Logout clears token

## Navigation

```javascript
- /login - Admin login
- /dashboard - Overview
- /users - User management
- /chefs - Chef management
- /bookings - Booking management
- /payments - Payment management
- /analytics - Analytics and reports
```

## Error Handling

- Global error handling
- User-friendly error messages
- Error logging
- Toast notifications

## Responsive Design
 
- Mobile responsive
- Tablet optimized
- Desktop layout
- Breakpoints for different screens

## Performance

- Code splitting
- Lazy loading
- Memoization
- Efficient rendering

## Data Export

- Export to CSV
- Export to PDF
- Print functionality
- Download reports

## Security

✅ JWT authentication
✅ Role-based access
✅ HTTPS only
✅ Input validation
✅ CORS configured
✅ Secure token storage

## Deployment

### Vercel
1. Connect GitHub repo
2. Configure build settings
3. Add environment variables
4. Deploy

### Netlify
1. Connect GitHub
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy

### Manual Deployment
```bash
npm run build
# Upload build folder to web server
```

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ADMIN_NAME=Chef Booking Admin
REACT_APP_ADMIN_VERSION=1.0.0
```

## Available Scripts

```bash
npm start       # Start development server
npm run build   # Create production build
npm test        # Run tests
npm run eject   # Eject CRA (one-way operation)
```

## Troubleshooting

### Login Issues
- Verify admin account exists
- Check email format
- Verify password

### Data Not Loading
- Check API URL
- Verify token is valid
- Review console errors

### Chart Issues
- Ensure data format is correct
- Check Recharts installation
- Verify data properties

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Metrics

- Page load time < 3s
- Time to interactive < 5s
- Lighthouse score > 90

## Dependencies

- **React** - UI framework
- **Material-UI** - Component library
- **Redux Toolkit** - State management
- **Recharts** - Charting library
- **Axios** - HTTP client
- **React Router** - Navigation

## Support

For issues and support, contact: support@chefbooking.com

---

**Last Updated:** May 2026
**Version:** 1.0.0
