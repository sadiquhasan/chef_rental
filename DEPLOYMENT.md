# Deployment Guide

Complete guide for deploying Chef Booking Application to production.

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] SSL certificates ready
- [ ] Domain names configured
- [ ] API endpoints tested
- [ ] Mobile build tested
- [ ] Admin dashboard tested

## Backend Deployment

### AWS EC2 Deployment

#### 1. Create EC2 Instance
```bash
# AMI: Ubuntu 20.04 LTS
# Instance Type: t3.medium or higher
# Storage: 30GB+ EBS
# Security Group: Allow ports 80, 443, 5000
```

#### 2. Connect and Setup
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install nodejs -y

# Verify installation
node -v
npm -v
```

#### 3. Install MongoDB
```bash
# Use MongoDB Atlas instead for production
# Create cluster at: https://www.mongodb.com/cloud/atlas
# Whitelist EC2 IP in MongoDB Atlas
```

#### 4. Deploy Application
```bash
# Clone repository
git clone https://github.com/your-repo/chef-booking.git
cd chef-booking/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with production values
nano .env

# Install PM2
npm install -g pm2

# Start with PM2
pm2 start server.js --name "chef-booking"
pm2 save
pm2 startup
```

#### 5. Setup Nginx Reverse Proxy
```bash
# Install Nginx
sudo apt install nginx -y

# Create config file
sudo nano /etc/nginx/sites-available/chef-booking

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}

# Enable config
sudo ln -s /etc/nginx/sites-available/chef-booking /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Setup SSL Certificate
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

### Render Deployment

#### 1. Connect GitHub
- Go to https://render.com
- Sign up/Login with GitHub
- Authorize Render

#### 2. Create Web Service
```
1. New Web Service
2. Select your repository
3. Set Name: chef-booking-api
4. Build Command: npm install
5. Start Command: npm start
```

#### 3. Add Environment Variables
```
Dashboard → chef-booking-api → Environment
Add all variables from .env.example
```

#### 4. Add MongoDB
```
New Database → MongoDB
Select appropriate plan
Get connection string
Update MONGODB_URI in environment
```

#### 5. Deploy
- Click "Deploy"
- Wait for build to complete
- Test endpoints

### Railway Deployment

#### 1. Connect GitHub
- Go to https://railway.app
- Sign up with GitHub
- Authorize Railway

#### 2. Create Project
```
New Project → GitHub Repo
Select chef-booking repository
```

#### 3. Add Services
```
Add MongoDB
Add PostgreSQL (optional)
```

#### 4. Configure Environment
```
Variables → Add all from .env.example
```

#### 5. Deploy
```
Railway auto-deploys on push
Monitor in Railway Dashboard
```

## Mobile App Deployment

### Android Deployment

#### 1. Generate Signed APK
```bash
cd mobile

# Build APK
expo build:android --type apk

# Or use EAS
eas build --platform android
```

#### 2. Upload to Google Play Store
```
1. Create Google Play Developer account ($25)
2. Create app listing
3. Upload signed APK
4. Fill in app details
5. Submit for review (24-48 hours)
```

#### 3. Create Store Listing
- App name and description
- Screenshots (2-8 images)
- Icon and feature graphic
- Privacy policy URL
- Contact email

### iOS Deployment

#### 1. Generate Build
```bash
eas build --platform ios

# Or manually
# Need macOS with Xcode
```

#### 2. Upload to App Store
```
1. Create Apple Developer account ($99/year)
2. Create app in App Store Connect
3. Upload build using Transporter
4. Fill in app details
5. Submit for review (24-48 hours)
```

#### 3. TestFlight (Optional)
```
1. Add testers in App Store Connect
2. Send TestFlight link
3. Test on real devices
4. Gather feedback
5. Submit to App Store
```

## Admin Dashboard Deployment

### Vercel Deployment

#### 1. Connect GitHub
```
1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel
```

#### 2. Import Project
```
1. Import GitHub repo
2. Select admin folder
3. Configure build settings
```

#### 3. Environment Variables
```
REACT_APP_API_URL=https://your-api.com/api
```

#### 4. Deploy
```
Click Deploy
Wait for build completion
Access at https://your-admin-domain.com
```

### Netlify Deployment

#### 1. Connect GitHub
```
1. Go to https://netlify.com
2. Sign up with GitHub
3. Connect repository
```

#### 2. Configure Build
```
Build command: npm run build
Publish directory: build
```

#### 3. Add Environment Variables
```
Settings → Build & Deploy → Environment
REACT_APP_API_URL=https://your-api.com/api
```

#### 4. Deploy
```
Netlify auto-deploys on push
Access at your-domain.netlify.app
```

## Database Setup

### MongoDB Atlas

#### 1. Create Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up and verify email

#### 2. Create Cluster
```
1. Create cluster (free tier available)
2. Choose region closest to users
3. Wait for cluster creation
```

#### 3. Configure Access
```
1. Create database user
2. Set password
3. Whitelist IP addresses
4. Create connection string
```

#### 4. Backup Strategy
```
1. Enable daily backups
2. Configure retention policy
3. Test restore process
4. Document backup schedule
```

## CI/CD Setup

### GitHub Actions

#### 1. Create Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 16
      - run: npm install
      - run: npm test
      - run: npm run build
```

#### 2. Deploy to Render
```yaml
- name: Deploy
  env:
    RENDER_API_KEY: ${{ secrets.RENDER_API_KEY }}
  run: |
    curl -X POST https://api.render.com/deploy/srv-xxx \
      -H "Authorization: Bearer $RENDER_API_KEY"
```

## Monitoring & Logging

### PM2 Monitoring
```bash
# Check status
pm2 status

# View logs
pm2 logs chef-booking

# Monitor in dashboard
pm2 web
```

### CloudWatch (AWS)
```
1. Enable CloudWatch monitoring
2. Set up alarms
3. Configure notifications
4. Track metrics
```

### Error Tracking
```
1. Setup Sentry
2. Configure error reporting
3. Monitor error rates
4. Get alerts for critical errors
```

## Security in Production

- [ ] HTTPS enabled
- [ ] Firewall configured
- [ ] Regular security audits
- [ ] Dependency updates
- [ ] API rate limiting
- [ ] Input validation
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CORS configured

## Performance Optimization

- [ ] Enable caching
- [ ] Compress responses
- [ ] CDN setup
- [ ] Database indexing
- [ ] Query optimization
- [ ] Image optimization
- [ ] Lazy loading
- [ ] Code splitting

## Rollback Procedure

### If Deployment Fails
```bash
# Render: Automatic rollback to previous version
# Railway: Use deployment history
# AWS: Revert EC2 or rollback changes
```

### Manual Rollback
```bash
# PM2
pm2 restart chef-booking

# Docker (if using)
docker-compose down
docker-compose up
```

## Monitoring Checklist

- [ ] API uptime monitoring
- [ ] Database performance
- [ ] Error rates
- [ ] Response times
- [ ] User activity
- [ ] Payment processing
- [ ] Email delivery
- [ ] Push notifications

## Post-Deployment

- [ ] Test all functionality
- [ ] Verify API endpoints
- [ ] Check database connectivity
- [ ] Test payment processing
- [ ] Verify notifications
- [ ] Check mobile app connectivity
- [ ] Monitor error logs
- [ ] Load testing

## Support & Maintenance

- [ ] Set up support email
- [ ] Create runbooks for common issues
- [ ] Schedule regular backups
- [ ] Plan security updates
- [ ] Monitor performance metrics
- [ ] Track user feedback

---

**Deployment Checklist Complete!**
Your Chef Booking Application is ready for production.

For support: support@chefbooking.com
