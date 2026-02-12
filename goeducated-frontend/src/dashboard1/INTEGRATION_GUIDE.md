# GoEducated.com - Enrollment Form Integration Guide

## 🔌 Integrating with Your Website

This guide explains how to integrate the Student Enrollment Form with your existing GoEducated.com website.

## Integration Options

### Option 1: Embedded Form (Recommended)
Embed the enrollment form directly into your website.

### Option 2: Separate Application
Host the enrollment system as a separate subdomain (e.g., enroll.goeducated.com).

### Option 3: Iframe Integration
Embed the form using an iframe.

---

## Option 1: Embedded Form Integration

### Step 1: Install Dependencies in Your React Project

```bash
# Navigate to your website's React project
cd your-goeducated-website

# Install required dependencies
npm install lucide-react
```

### Step 2: Copy the Form Component

```bash
# Copy StudentEnrollmentForm.jsx to your components directory
cp StudentEnrollmentForm.jsx src/components/
```

### Step 3: Update API Endpoint

In `StudentEnrollmentForm.jsx`, update the API endpoint:

```javascript
// Change this line (around line 346)
const response = await fetch('https://api.goeducated.com/api/enrollment/submit', {
  method: 'POST',
  body: submitData,
});

// Replace 'https://api.goeducated.com' with your actual API URL
```

### Step 4: Add Route to Your Website

In your main `App.js` or routing file:

```javascript
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StudentEnrollmentForm from './components/StudentEnrollmentForm';

function App() {
  return (
    <Router>
      <Routes>
        {/* Your existing routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        
        {/* Add enrollment route */}
        <Route path="/enroll" element={<StudentEnrollmentForm />} />
      </Routes>
    </Router>
  );
}
```

### Step 5: Add Navigation Link

Add a link to the enrollment form in your navigation:

```javascript
<nav>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/courses">Courses</Link>
  <Link to="/enroll">Enroll Now</Link>
</nav>
```

---

## Option 2: Subdomain Setup

### Step 1: Set Up Subdomain

1. **In Your Domain Registrar/DNS Provider:**
   - Add A record: `enroll.goeducated.com` → `your-server-ip`
   - Or CNAME record: `enroll` → `your-hosting-provider.com`

2. **Deploy the Standalone App:**
   ```bash
   # Build the React app
   cd client
   npm run build
   
   # Deploy to your hosting (example: Netlify)
   netlify deploy --prod --dir=build
   ```

3. **Configure Your Web Server (Nginx Example):**
   ```nginx
   server {
       listen 80;
       server_name enroll.goeducated.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Step 2: Link from Main Website

```html
<!-- On your main website -->
<a href="https://enroll.goeducated.com" class="enroll-button">
  Enroll Now
</a>
```

---

## Option 3: Iframe Integration

### Step 1: Host the Form

Deploy the enrollment form to a URL (e.g., https://enroll.goeducated.com)

### Step 2: Embed in Your Website

```html
<!-- On any page of your main website -->
<div class="enrollment-container">
  <iframe 
    src="https://enroll.goeducated.com" 
    width="100%" 
    height="1200px" 
    frameborder="0"
    title="Student Enrollment Form"
    allow="camera; microphone; clipboard-write"
  ></iframe>
</div>

<style>
  .enrollment-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .enrollment-container iframe {
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
</style>
```

### Step 3: Handle Iframe Communication (Optional)

For advanced integration with messaging:

```javascript
// In your parent website
window.addEventListener('message', function(event) {
  if (event.origin !== 'https://enroll.goeducated.com') return;
  
  if (event.data.type === 'enrollmentSuccess') {
    console.log('Enrollment successful:', event.data.applicationId);
    // Redirect or show success message
    window.location.href = '/enrollment-success';
  }
});
```

```javascript
// In StudentEnrollmentForm.jsx (after successful submission)
if (window.parent !== window) {
  // We're in an iframe
  window.parent.postMessage({
    type: 'enrollmentSuccess',
    applicationId: result.applicationId
  }, 'https://www.goeducated.com');
}
```

---

## Backend API Integration

### Step 1: Deploy Backend API

#### Using Heroku:
```bash
# Login to Heroku
heroku login

# Create new app
heroku create goeducated-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://www.goeducated.com

# Deploy
git init
git add .
git commit -m "Deploy enrollment API"
git push heroku main
```

Your API will be available at: `https://goeducated-api.herokuapp.com`

#### Using AWS EC2:
```bash
# SSH into your EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Clone your repository
git clone your-repo-url
cd your-repo

# Install dependencies
npm install

# Start with PM2
pm2 start server.js --name goeducated-api
pm2 startup
pm2 save
```

### Step 2: Configure CORS

In `server.js`, update CORS configuration:

```javascript
const cors = require('cors');

// Update CORS to allow your domain
app.use(cors({
  origin: [
    'https://www.goeducated.com',
    'https://goeducated.com',
    'https://enroll.goeducated.com'
  ],
  credentials: true
}));
```

### Step 3: Set Up SSL/HTTPS

#### Using Let's Encrypt (Free):
```bash
# Install Certbot
sudo apt-get install certbot

# Get certificate
sudo certbot certonly --standalone -d api.goeducated.com

# Update your web server config to use HTTPS
```

#### Nginx HTTPS Configuration:
```nginx
server {
    listen 443 ssl;
    server_name api.goeducated.com;
    
    ssl_certificate /etc/letsencrypt/live/api.goeducated.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.goeducated.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## Database Setup

### MongoDB Atlas (Cloud - Recommended)

1. **Create Account**: Go to mongodb.com/cloud/atlas

2. **Create Cluster**:
   - Choose free tier (M0)
   - Select region closest to your users
   - Click "Create Cluster"

3. **Set Up Database Access**:
   - Database Access → Add New Database User
   - Create username and password
   - Grant "Read and write to any database" role

4. **Set Up Network Access**:
   - Network Access → Add IP Address
   - For testing: Allow Access from Anywhere (0.0.0.0/0)
   - For production: Add your server's IP

5. **Get Connection String**:
   - Clusters → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your password
   - Replace `<dbname>` with `goeducated`

6. **Update Environment Variables**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/goeducated?retryWrites=true&w=majority
   ```

---

## WordPress Integration

If your main website is WordPress:

### Method 1: Shortcode

Create a custom plugin:

```php
<?php
/**
 * Plugin Name: GoEducated Enrollment Form
 * Description: Embed enrollment form
 * Version: 1.0
 */

function goeducated_enrollment_form_shortcode() {
    return '<iframe src="https://enroll.goeducated.com" 
                    width="100%" 
                    height="1200px" 
                    frameborder="0"></iframe>';
}
add_shortcode('enrollment_form', 'goeducated_enrollment_form_shortcode');
?>
```

Use in any page:
```
[enrollment_form]
```

### Method 2: Custom Page Template

Create `page-enrollment.php`:

```php
<?php
/**
 * Template Name: Enrollment Form
 */

get_header();
?>

<div id="enrollment-root"></div>

<script src="https://enroll.goeducated.com/static/js/main.js"></script>
<link rel="stylesheet" href="https://enroll.goeducated.com/static/css/main.css">

<?php
get_footer();
?>
```

---

## Testing the Integration

### 1. Local Testing

```bash
# Start backend
npm start

# Start frontend (in another terminal)
cd client
npm start

# Test API
curl http://localhost:5000/api/health
```

### 2. Test Submission

Fill out the form and submit. Check:
- Form submits successfully
- Data appears in database
- Confirmation message shows
- Application ID is generated

### 3. Test Admin Dashboard

Access admin dashboard and verify:
- Enrollment appears in list
- Details are correct
- Status can be updated
- Export works

---

## Monitoring & Maintenance

### Set Up Error Tracking

Install Sentry:

```bash
npm install @sentry/node @sentry/react
```

**Backend (server.js):**
```javascript
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

**Frontend:**
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

### Set Up Logging

Use Winston for structured logging:

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

// Use throughout your code
logger.info('Enrollment submitted', { applicationId: 'GOE-123' });
logger.error('Database connection failed', { error: err.message });
```

---

## Security Checklist

- [ ] HTTPS enabled on all domains
- [ ] CORS properly configured
- [ ] Environment variables secured
- [ ] MongoDB authentication enabled
- [ ] File upload validation active
- [ ] Rate limiting implemented
- [ ] Input sanitization in place
- [ ] Error messages don't expose sensitive info
- [ ] Backup strategy configured
- [ ] Monitoring and alerts set up

---

## Performance Optimization

### 1. Enable Compression

```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Cache Static Assets

```javascript
app.use(express.static('public', {
  maxAge: '1d',
  etag: false
}));
```

### 3. Database Indexing

Already configured in the schema, but verify:

```javascript
// In MongoDB shell
db.enrollments.getIndexes()
```

### 4. CDN for Assets

Use Cloudflare or AWS CloudFront for static assets.

---

## Support & Troubleshooting

### Common Issues

**Issue**: CORS error in browser
**Solution**: Update CORS configuration in server.js to include your domain

**Issue**: File upload fails
**Solution**: Check uploads directory exists and has write permissions

**Issue**: Database connection timeout
**Solution**: Verify MongoDB connection string and network access settings

**Issue**: Form doesn't submit
**Solution**: Check browser console for errors, verify API endpoint is correct

---

## Go-Live Checklist

- [ ] Backend API deployed and tested
- [ ] Frontend deployed and accessible
- [ ] Database connected and indexed
- [ ] SSL certificates installed
- [ ] Environment variables set correctly
- [ ] CORS configured for production domains
- [ ] Error tracking configured
- [ ] Backup strategy active
- [ ] Monitoring alerts configured
- [ ] Documentation updated
- [ ] Team trained on admin dashboard
- [ ] Support email/contact set up
- [ ] Load testing completed
- [ ] Security audit passed

---

## Post-Launch

### Week 1
- Monitor error rates closely
- Check form completion rates
- Verify email notifications
- Collect initial user feedback

### Month 1
- Review performance metrics
- Optimize based on usage patterns
- Plan feature enhancements
- Update documentation

### Ongoing
- Regular security updates
- Database optimization
- Feature additions based on feedback
- Scale resources as needed

---

## Contact & Support

**Technical Support**: dev@goeducated.com  
**Documentation**: https://docs.goeducated.com  
**API Status**: https://status.goeducated.com

---

## Success!

Your enrollment system is now fully integrated with GoEducated.com and ready to accept student applications!

For custom development or enterprise support, contact: enterprise@goeducated.com

---

© 2025 GoEducated.com - Integration Guide v1.0
