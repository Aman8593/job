# Quick Start Guide - Job Portal Frontend

Get up and running with the Job Portal frontend in minutes!

## Prerequisites

- Node.js 16+ and npm
- (Optional) Running microservices for full functionality

## Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Option 1: With Microservices (Full Functionality)

1. Start all microservices first:
   - User Service (port 5454)
   - Job Service (port 8082)
   - Company Service (port 8081)
   - Application Service (port 8123)
   - Admin Service (port 8085)
   - Other services as needed

2. Start the frontend:
```bash
npm run dev
```

3. Open browser: `http://localhost:5173`

### Option 2: Demo Mode (No Microservices Required)

1. Just start the frontend:
```bash
npm run dev
```

2. Open browser: `http://localhost:5173`

3. The app will automatically use seed data when APIs are unavailable

## Demo Accounts

### Job Seeker Account
```
Email: jane.smith@example.com
Password: password123
```
- Browse jobs
- Apply for positions
- Track applications

### Employer Account
```
Email: john.doe@example.com
Password: password123
```
- Post jobs
- View applications
- Manage listings

### Admin Account
```
Email: admin@jobportal.com
Password: password123
```
- Full system access
- User management
- Reports and analytics

## Quick Tour

### 1. Home Page
- Search jobs
- View featured jobs
- Browse top companies
- See platform statistics

### 2. Browse Jobs
- Filter by type, mode, location
- Search by keywords
- View job details
- Apply directly

### 3. Dashboard (After Login)
- View your statistics
- Recent job postings
- Your applications
- Notifications

### 4. Applications
- Track all applications
- Filter by status
- View application details

### 5. Profile
- Update personal information
- Manage account settings

### 6. Admin Panel (Admin Only)
- Dashboard with stats
- Manage users
- Manage jobs
- Manage applications
- View reports

## Features to Try

### As Job Seeker
1. Register a new account
2. Browse available jobs
3. Search for specific skills
4. Apply for a job
5. Track application status
6. Update your profile

### As Employer
1. Login with employer account
2. View company jobs
3. Check applications
4. Post a new job (if admin endpoints available)

### As Admin
1. Login with admin account
2. View dashboard statistics
3. Manage users
4. Manage job postings
5. Update application statuses
6. View reports

## API Connection Status

The app displays connection status:
- ✓ **Connected to API** - Using real microservices
- ℹ **Using demo data** - APIs unavailable, using seed data

## Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Failed
- Check if microservices are running
- Verify ports in `src/config/api.js`
- App will work with seed data anyway

### CORS Errors
- Ensure microservices have CORS enabled
- Check proxy settings in `vite.config.js`

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure Overview

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── config/         # Configuration
│   ├── data/           # Seed data
│   └── App.jsx         # Main app component
├── public/             # Static assets
└── package.json        # Dependencies
```

## Key Files

- `src/config/api.js` - API endpoint configuration
- `src/services/api.service.js` - API service layer
- `src/data/seedData.js` - Fallback seed data
- `src/App.jsx` - Main application with routing

## Next Steps

1. **Explore the UI** - Navigate through all pages
2. **Test Features** - Try creating, updating, deleting
3. **Check API Calls** - Open browser DevTools Network tab
4. **Customize** - Modify seed data or styling
5. **Connect APIs** - Start microservices for full functionality

## Testing Workflow

### Test Job Application Flow
1. Login as job seeker
2. Browse jobs
3. Click on a job
4. Fill application form
5. Submit application
6. Check "My Applications"
7. View application status

### Test Admin Workflow
1. Login as admin
2. View dashboard stats
3. Go to "Manage Jobs"
4. Update job status
5. Go to "Manage Applications"
6. Update application status
7. View reports

## Performance Tips

- Use Chrome DevTools for debugging
- Check Network tab for API calls
- Monitor Console for errors
- Use React DevTools extension

## Common Issues

### Issue: Blank Page
**Solution:** Check browser console for errors

### Issue: Login Not Working
**Solution:** 
- Try demo credentials
- Check if token is stored in localStorage
- Clear browser cache

### Issue: Jobs Not Loading
**Solution:**
- Check API connection status
- Verify seed data in `src/data/seedData.js`
- Check browser console

### Issue: Styling Issues
**Solution:**
- Clear browser cache
- Check CSS files are imported
- Verify class names

## Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Vite Documentation](https://vitejs.dev)

## Support

For issues:
1. Check this guide
2. Review README.md
3. Check API_DOCUMENTATION.md
4. Inspect browser console
5. Test with seed data first

## What's Next?

- Add more features
- Customize styling
- Integrate with real APIs
- Deploy to production
- Add tests
- Improve performance

---

**Happy Coding! 🚀**
