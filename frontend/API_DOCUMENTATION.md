# Job Portal Frontend - API Documentation

This document describes all API endpoints used by the frontend application.

## Base URLs

```javascript
USER_SERVICE: 'http://localhost:5454'
JOB_SERVICE: 'http://localhost:8082'
COMPANY_SERVICE: 'http://localhost:8081'
APPLICATION_SERVICE: 'http://localhost:8123'
ADMIN_SERVICE: 'http://localhost:8085'
NOTIFICATION_SERVICE: 'http://localhost:8086'
PROFILE_SERVICE: 'http://localhost:8087'
RESUME_SERVICE: 'http://localhost:8088'
```

## Authentication

All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Service (Job Service)

### Login
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

### Register
```
POST /api/auth/register
Body: { userId, email, password, fullName, role }
Response: { token, user }
```

### Validate Token
```
POST /api/auth/validate
Headers: Authorization: Bearer <token>
Response: { valid: boolean }
```

---

## Job Service

### Get All Jobs
```
GET /api/jobs/
Headers: Authorization: Bearer <token>
Response: [{ id, title, description, ... }]
```

### Get Job by ID
```
GET /api/jobs/:id
Headers: Authorization: Bearer <token>
Response: { id, title, description, ... }
```

### Search Jobs
```
GET /api/jobs/search?keyword=<keyword>
Headers: Authorization: Bearer <token>
Response: [{ id, title, description, ... }]
```

### Get Jobs by Company
```
GET /api/jobs/companies/:companyId?isFullTime=true&isPartTime=false
Headers: Authorization: Bearer <token>
Response: [{ id, title, description, ... }]
```

### Create Job (Admin/Employer)
```
POST /api/admin/jobs?companyId=<companyId>
Headers: Authorization: Bearer <token>
Body: {
  title, description, minSalary, maxSalary,
  location, experience, workMode, jobType,
  status, keySkills
}
Response: { id, title, ... }
```

### Update Job (Admin/Employer)
```
PUT /api/admin/jobs/:id
Headers: Authorization: Bearer <token>
Body: { title, description, ... }
Response: { id, title, ... }
```

### Update Job Status (Admin/Employer)
```
PUT /api/admin/jobs/:id/status?status=<status>
Headers: Authorization: Bearer <token>
Response: { id, status, ... }
```

### Delete Job (Admin/Employer)
```
DELETE /api/admin/jobs/:id
Headers: Authorization: Bearer <token>
Response: { success: true }
```

---

## Company Service

### Get All Companies
```
GET /api/companies
Response: [{ id, name, description, ... }]
```

### Get Company by ID
```
GET /api/companies/:id
Response: { id, name, description, ... }
```

### Create Company
```
POST /api/companies
Headers: Authorization: Bearer <token>
Body: { name, description, industry, location, website, size, logo }
Response: { id, name, ... }
```

### Update Company
```
PUT /api/companies/:id
Headers: Authorization: Bearer <token>
Body: { name, description, ... }
Response: { id, name, ... }
```

### Delete Company
```
DELETE /api/companies/:id
Headers: Authorization: Bearer <token>
Response: { success: true }
```

---

## Application Service

### Create Application
```
POST /applications
Headers: Authorization: Bearer <token>
Body: { jobId, applicantId, resume, coverLetter }
Response: { id, jobId, applicantId, status, ... }
```

### Get Application by ID
```
GET /applications/:id
Headers: Authorization: Bearer <token>
Response: { id, jobId, applicantId, ... }
```

### Get Applications by User
```
GET /applications/user/:userId
Headers: Authorization: Bearer <token>
Response: [{ id, jobId, applicantId, ... }]
```

### Get Applications by Job
```
GET /applications/job/:jobId
Headers: Authorization: Bearer <token>
Response: [{ id, jobId, applicantId, ... }]
```

### Update Application Status (Admin)
```
PUT /api/admin/applications/:id/status?status=<status>
Headers: Authorization: Bearer <token>
Response: { id, status, ... }
```

---

## Admin Service

### Get Dashboard Stats
```
GET /api/admin/dashboard/stats
Headers: Authorization: Bearer <token>
Response: {
  totalUsers, totalJobs, activeJobs,
  totalApplications, totalCompanies
}
```

### Get All Users
```
GET /api/admin/users
Headers: Authorization: Bearer <token>
Response: [{ id, fullName, email, role, ... }]
```

### Get User by ID
```
GET /api/admin/users/:id
Headers: Authorization: Bearer <token>
Response: { id, fullName, email, role, ... }
```

### Update User
```
PUT /api/admin/users/:id
Headers: Authorization: Bearer <token>
Body: { fullName, email, role, ... }
Response: { id, fullName, ... }
```

### Delete User
```
DELETE /api/admin/users/:id
Headers: Authorization: Bearer <token>
Response: { success: true }
```

### Get Job Report
```
GET /api/admin/reports/jobs
Headers: Authorization: Bearer <token>
Response: { active, closed, draft, total }
```

### Get Application Report
```
GET /api/admin/reports/applications
Headers: Authorization: Bearer <token>
Response: { applied, shortlisted, rejected, hired, total }
```

### Get User Report
```
GET /api/admin/reports/users
Headers: Authorization: Bearer <token>
Response: { jobSeekers, employers, admins, total }
```

---

## User Service

### Get User Profile
```
GET /api/users/profile
Headers: Authorization: Bearer <token>
Response: { id, fullName, email, phone, location, bio, ... }
```

### Update User Profile
```
PUT /api/users/profile
Headers: Authorization: Bearer <token>
Body: { fullName, email, phone, location, bio }
Response: { id, fullName, ... }
```

---

## Notification Service

### Get All Notifications
```
GET /api/notifications
Headers: Authorization: Bearer <token>
Response: [{ id, title, message, type, read, createdAt, ... }]
```

### Get Unread Notifications
```
GET /api/notifications/unread
Headers: Authorization: Bearer <token>
Response: [{ id, title, message, ... }]
```

### Mark Notification as Read
```
PUT /api/notifications/:id/read
Headers: Authorization: Bearer <token>
Response: { id, read: true }
```

---

## Profile Service

### Get Profile
```
GET /api/profile
Headers: Authorization: Bearer <token>
Response: {
  id, userId, fullName, email, phone, location, bio,
  skills: [], experience: [], education: []
}
```

### Update Profile
```
PUT /api/profile
Headers: Authorization: Bearer <token>
Body: { fullName, email, phone, location, bio }
Response: { id, fullName, ... }
```

### Add Skill
```
POST /api/profile/skills
Headers: Authorization: Bearer <token>
Body: { name, level }
Response: { id, name, level }
```

### Add Experience
```
POST /api/profile/experience
Headers: Authorization: Bearer <token>
Body: { company, position, startDate, endDate, description }
Response: { id, company, position, ... }
```

### Add Education
```
POST /api/profile/education
Headers: Authorization: Bearer <token>
Body: { institution, degree, startDate, endDate }
Response: { id, institution, degree, ... }
```

---

## Resume Service

### Upload Resume
```
POST /api/resume/upload
Headers: 
  Authorization: Bearer <token>
  Content-Type: multipart/form-data
Body: FormData with file
Response: { url, uploadedAt }
```

### Get Resume
```
GET /api/resume/:userId
Headers: Authorization: Bearer <token>
Response: { id, userId, fileName, url, uploadedAt }
```

### Delete Resume
```
DELETE /api/resume/:id
Headers: Authorization: Bearer <token>
Response: { success: true }
```

---

## Data Models

### User
```javascript
{
  id: number,
  userId: string,
  email: string,
  fullName: string,
  role: 'JOB_SEEKER' | 'EMPLOYER' | 'ADMIN',
  createdAt: string (ISO date)
}
```

### Job
```javascript
{
  id: number,
  title: string,
  description: string,
  minSalary: string,
  maxSalary: string,
  location: string,
  experience: number,
  workMode: 'REMOTE' | 'HYBRID' | 'ONSITE',
  jobType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP',
  status: 'ACTIVE' | 'CLOSED' | 'DRAFT',
  keySkills: string,
  companyId: number,
  postedDate: string (ISO date)
}
```

### Company
```javascript
{
  id: number,
  name: string,
  description: string,
  industry: string,
  location: string,
  website: string,
  size: string,
  logo: string (URL),
  createdAt: string (ISO date)
}
```

### Application
```javascript
{
  id: number,
  jobId: number,
  applicantId: number,
  resume: string (URL),
  coverLetter: string,
  status: 'APPLIED' | 'SHORTLISTED' | 'REJECTED' | 'HIRED',
  appliedDate: string (ISO date)
}
```

### Notification
```javascript
{
  id: number,
  userId: number,
  title: string,
  message: string,
  type: 'APPLICATION' | 'JOB' | 'SYSTEM',
  read: boolean,
  createdAt: string (ISO date)
}
```

---

## Error Handling

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "Invalid request data",
  "message": "Detailed error message"
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden",
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Not Found",
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

---

## Frontend API Service Usage

The frontend uses `apiService` which automatically handles:
- JWT token injection
- Error handling
- Fallback to seed data
- Response formatting

Example:
```javascript
import apiService from './services/api.service';

// Make API call
const response = await apiService.jobs.getAll();

// Response structure
{
  data: [...],        // Actual data
  source: 'api'       // 'api' or 'seed'
}
```

---

## Testing APIs

### Using Postman
1. Import the Postman collections from microservice directories
2. Set environment variables (base_url, jwt_token)
3. Run authentication requests first
4. Use the token for protected endpoints

### Using Frontend
1. Start the frontend: `npm run dev`
2. Login with demo credentials
3. Check browser console for API calls
4. Network tab shows request/response details

### Using cURL
```bash
# Login
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john.doe@example.com","password":"password123"}'

# Get jobs (with token)
curl -X GET http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer <your-token>"
```

---

## Notes

1. All dates are in ISO 8601 format
2. JWT tokens expire after a configured time (check microservice settings)
3. Some endpoints require specific roles (ADMIN, EMPLOYER)
4. File uploads use multipart/form-data
5. Query parameters are optional unless specified
6. The frontend automatically falls back to seed data if APIs are unavailable
