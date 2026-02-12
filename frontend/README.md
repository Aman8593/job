# Job Portal Frontend

A comprehensive React-based frontend application for the Job Portal microservices system.

## Features

### For Job Seekers
- Browse and search jobs
- View job details
- Apply for jobs
- Track application status
- Manage profile
- View notifications

### For Employers
- Post job listings
- Manage job postings
- View applications
- Update application status

### For Admins
- Dashboard with statistics
- Manage users
- Manage jobs
- Manage applications
- View reports

## Technology Stack

- React 19.2.0
- React Router DOM 6.22.0
- Axios 1.6.7
- Vite 7.3.1

## Architecture

### API Integration with Fallback
The application uses a smart API service layer that:
1. Attempts to connect to real microservices
2. Falls back to seed data if APIs are unavailable
3. Displays connection status to users

### Microservices Integration

The frontend connects to the following microservices:

| Service | Port | Base URL |
|---------|------|----------|
| User Service | 5454 | http://localhost:5454 |
| Job Service | 8082 | http://localhost:8082 |
| Company Service | 8081 | http://localhost:8081 |
| Application Service | 8123 | http://localhost:8123 |
| Admin Service | 8085 | http://localhost:8085 |
| Notification Service | 8086 | http://localhost:8086 |
| Profile Service | 8087 | http://localhost:8087 |
| Resume Service | 8088 | http://localhost:8088 |

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.jsx
│   │       ├── Navbar.css
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Jobs.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Companies.jsx
│   │   ├── CompanyDetails.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Applications.jsx
│   │   ├── Profile.jsx
│   │   ├── NotFound.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminUsers.jsx
│   │       ├── AdminJobs.jsx
│   │       └── AdminApplications.jsx
│   ├── services/
│   │   └── api.service.js
│   ├── config/
│   │   └── api.js
│   ├── data/
│   │   └── seedData.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Configuration

### API Endpoints
Edit `src/config/api.js` to configure microservice URLs:

```javascript
export const API_CONFIG = {
  USER_SERVICE: 'http://localhost:5454',
  JOB_SERVICE: 'http://localhost:8082',
  COMPANY_SERVICE: 'http://localhost:8081',
  APPLICATION_SERVICE: 'http://localhost:8123',
  ADMIN_SERVICE: 'http://localhost:8085',
  // ... other services
};
```

### Seed Data
Modify `src/data/seedData.js` to customize fallback data when APIs are unavailable.

## Features in Detail

### Authentication
- JWT-based authentication
- Login and registration
- Protected routes
- Role-based access control (Job Seeker, Employer, Admin)

### Job Management
- Browse all jobs
- Search jobs by keyword
- Filter by job type, work mode, location
- View detailed job information
- Apply for jobs

### Application Tracking
- View all applications
- Filter by status (Applied, Shortlisted, Rejected, Hired)
- Track application progress

### Admin Panel
- Dashboard with statistics
- User management (view, delete)
- Job management (view, update status, delete)
- Application management (view, update status)
- Reports and analytics

### Responsive Design
- Mobile-friendly interface
- Adaptive layouts
- Touch-friendly controls

## API Service Layer

The `api.service.js` provides a unified interface for all API calls with automatic fallback:

```javascript
// Example usage
const response = await apiService.jobs.getAll();
// response = { data: [...], source: 'api' | 'seed' }
```

### Available Services

- `apiService.auth` - Authentication
- `apiService.jobs` - Job operations
- `apiService.companies` - Company operations
- `apiService.applications` - Application operations
- `apiService.admin` - Admin operations
- `apiService.users` - User profile operations
- `apiService.notifications` - Notifications
- `apiService.profile` - Profile management
- `apiService.resume` - Resume operations

## Demo Credentials

### Job Seeker
- Email: jane.smith@example.com
- Password: password123

### Employer
- Email: john.doe@example.com
- Password: password123

### Admin
- Email: admin@jobportal.com
- Password: password123

## Testing

### With Microservices Running
1. Start all microservices
2. Run the frontend
3. The app will connect to real APIs

### Without Microservices (Demo Mode)
1. Run only the frontend
2. The app will use seed data
3. All features work with mock data

## Key Features

### Smart API Integration
- Automatic fallback to seed data
- Connection status indicators
- Graceful error handling

### Real-time Updates
- Application status tracking
- Notification system
- Dashboard statistics

### User Experience
- Clean, modern UI
- Intuitive navigation
- Fast page loads
- Responsive design

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your microservices have CORS enabled:

```java
@CrossOrigin(origins = "http://localhost:5173")
```

### API Connection Failed
The app will automatically fall back to seed data. Check:
1. Microservices are running
2. Correct ports in `api.js`
3. Network connectivity

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Future Enhancements

- Real-time chat between employers and candidates
- Advanced search with filters
- Resume builder
- Interview scheduling
- Email notifications
- Social media integration
- Analytics dashboard
- Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Job Portal microservices system.

## Support

For issues or questions:
- Check the documentation
- Review seed data in `src/data/seedData.js`
- Verify API configurations in `src/config/api.js`
- Test with seed data first before connecting to APIs
