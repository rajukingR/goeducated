# GoEducated Enrollment System - Quick Start Guide

## 🚀 Quick Installation (5 Minutes)

### Prerequisites Check
```bash
# Check Node.js (should be v14+)
node --version

# Check npm
npm --version

# Check MongoDB
mongod --version
```

### Step 1: Project Setup (1 minute)
```bash
# Create project directory
mkdir goeducated-enrollment
cd goeducated-enrollment

# Copy all provided files to this directory
# - server.js
# - StudentEnrollmentForm.jsx
# - AdminDashboard.jsx
# - package.json
# - .env.example
# - dbInit.js
# - README.md
```

### Step 2: Backend Setup (2 minutes)
```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env (use default for local development)
# No changes needed for local testing

# Initialize database with sample data
node dbInit.js reset

# Start backend server
npm start
```

Backend will be running at: http://localhost:5000

### Step 3: Frontend Setup (2 minutes)
Open a new terminal:

```bash
# Create React app
npx create-react-app client
cd client

# Install dependencies
npm install lucide-react

# Copy StudentEnrollmentForm.jsx to client/src/
# Copy AdminDashboard.jsx to client/src/

# Update src/App.js
```

**Replace client/src/App.js with:**
```javascript
import React, { useState } from 'react';
import StudentEnrollmentForm from './StudentEnrollmentForm';
import AdminDashboard from './AdminDashboard';

function App() {
  const [view, setView] = useState('form'); // 'form' or 'admin'

  return (
    <div className="App">
      {/* Navigation Tabs */}
      <div style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        backgroundColor: '#1e40af', 
        padding: '10px 20px', 
        zIndex: 1000,
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={() => setView('form')}
          style={{
            padding: '8px 16px',
            backgroundColor: view === 'form' ? '#fff' : 'transparent',
            color: view === 'form' ? '#1e40af' : '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Student Enrollment Form
        </button>
        <button
          onClick={() => setView('admin')}
          style={{
            padding: '8px 16px',
            backgroundColor: view === 'admin' ? '#fff' : 'transparent',
            color: view === 'admin' ? '#1e40af' : '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Admin Dashboard
        </button>
      </div>

      {/* Content */}
      <div style={{ marginTop: '60px' }}>
        {view === 'form' ? <StudentEnrollmentForm /> : <AdminDashboard />}
      </div>
    </div>
  );
}

export default App;
```

```bash
# Start frontend
npm start
```

Frontend will open at: http://localhost:3000

## ✅ Verification

1. **Frontend**: Visit http://localhost:3000
   - Should see the enrollment form
   - Click "Admin Dashboard" tab to see admin panel
   
2. **Backend**: Visit http://localhost:5000/api/health
   - Should see: `{"status":"OK","message":"GoEducated API is running"}`

3. **Database**: 
   ```bash
   node dbInit.js stats
   ```
   - Should show 3 sample enrollments

## 🎯 Testing the System

### Test 1: Submit New Enrollment
1. Go to http://localhost:3000
2. Fill out the form (all steps)
3. Submit
4. You should see success message with Application ID

### Test 2: View in Admin Dashboard
1. Click "Admin Dashboard" tab
2. See your new enrollment in the list
3. Click the eye icon to view details
4. Update status

### Test 3: API Testing
```bash
# Get all enrollments
curl http://localhost:5000/api/enrollments

# Get statistics
curl http://localhost:5000/api/enrollment/stats/summary
```

## 📁 Project Structure
```
goeducated-enrollment/
├── server.js                    # Backend API server
├── dbInit.js                    # Database initialization
├── package.json                 # Backend dependencies
├── .env                         # Environment variables
├── README.md                    # Full documentation
├── QUICKSTART.md               # This file
├── uploads/                     # File uploads directory
└── client/                      # React frontend
    ├── src/
    │   ├── App.js              # Main app with navigation
    │   ├── StudentEnrollmentForm.jsx
    │   └── AdminDashboard.jsx
    └── package.json            # Frontend dependencies
```

## 🔧 Common Issues & Solutions

### Issue 1: MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service
```bash
# Linux/Mac
sudo systemctl start mongod

# Mac with Homebrew
brew services start mongodb-community

# Windows
net start MongoDB
```

### Issue 2: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change port in .env
```
PORT=5001
```

### Issue 3: CORS Error in Browser
```
Access to fetch at 'http://localhost:5000' blocked by CORS policy
```
**Solution**: Already handled in server.js, but verify:
```javascript
// In server.js
app.use(cors());
```

### Issue 4: File Upload Fails
**Solution**: Create uploads directory
```bash
mkdir uploads
chmod 755 uploads
```

## 🌐 Production Deployment

### Option 1: Heroku (Backend)
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create goeducated-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set NODE_ENV=production

# Deploy
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### Option 2: Netlify (Frontend)
```bash
cd client
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### Option 3: Vercel (Full Stack)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📊 Database Commands

```bash
# View statistics
node dbInit.js stats

# Add sample data
node dbInit.js seed

# Clear all data
node dbInit.js clear

# Reset database (clear + seed)
node dbInit.js reset
```

## 🔐 Security Checklist for Production

- [ ] Change JWT_SECRET in .env
- [ ] Use strong MongoDB password
- [ ] Enable MongoDB authentication
- [ ] Set up HTTPS
- [ ] Configure rate limiting
- [ ] Add input sanitization
- [ ] Enable CORS for specific domains only
- [ ] Set up monitoring (e.g., PM2)
- [ ] Configure backup strategy
- [ ] Add error logging (e.g., Sentry)

## 📧 Email Setup (Optional)

To enable email notifications:

1. **Gmail Setup**:
   ```
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-specific-password
   ```

2. **Get App Password**: 
   - Go to Google Account → Security
   - Enable 2-Step Verification
   - Generate App Password

3. **Uncomment in server.js**:
   ```javascript
   // Line in enrollment submission
   await sendConfirmationEmail(enrollment.personalInfo.email, enrollment.applicationId);
   ```

## 🎓 Student Category Examples

- **High School**: For students in 9th-10th grade
- **Pre-University**: For students in 11th-12th grade
- **Undergraduate**: Currently pursuing bachelor's degree
- **Graduate**: Completed bachelor's degree
- **Postgraduate**: Currently pursuing/completed master's
- **Working Professional**: Currently employed

## 📱 Features Overview

### Student Form Features
✅ Multi-step form (6 steps)
✅ Real-time validation
✅ File uploads (photos, certificates)
✅ Progress indicator
✅ Template download
✅ Responsive design

### Admin Dashboard Features
✅ View all enrollments
✅ Search and filter
✅ Status management
✅ Statistics dashboard
✅ Export to CSV
✅ Detailed view

## 🆘 Support

If you need help:
1. Check README.md for detailed documentation
2. Review console logs for errors
3. Verify all services are running
4. Check environment variables

## 📝 Next Steps

1. ✅ Complete quick setup
2. ✅ Test the system
3. ⬜ Customize for your needs
4. ⬜ Add your branding
5. ⬜ Set up production deployment
6. ⬜ Configure email notifications
7. ⬜ Add payment integration (if needed)

## 🎉 Success!

You now have a fully functional enrollment system running!

- **Submit enrollments**: http://localhost:3000
- **Admin dashboard**: http://localhost:3000 (click Admin Dashboard tab)
- **API**: http://localhost:5000/api

---

**Need Help?** Contact: support@goeducated.com
