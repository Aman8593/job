# Testing Guide - Job Portal Frontend

Comprehensive guide for testing all features of the Job Portal frontend.

## Test Scenarios

### 1. Authentication Tests

#### Test 1.1: User Registration
**Steps:**
1. Navigate to `/register`
2. Fill in all fields:
   - Full Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   - Role: "Job Seeker"
3. Click "Sign Up"

**Expected Result:**
- User is registered
- Redirected to dashboard
- Token stored in localStorage
- User info displayed in navbar

#### Test 1.2: User Login
**Steps:**
1. Navigate to `/login`
2. Enter credentials:
   - Email: "jane.smith@example.com"
   - Password: "password123"
3. Click "Login"

**Expected Result:**
- User is logged in
- Redirected to dashboard
- Welcome message shows user name
- Navbar shows user options

#### Test 1.3: Logout
**Steps:**
1. Login first
2. Click "Logout" in navbar

**Expected Result:**
- User is logged out
- Redirected to home page
- Token removed from localStorage
- Navbar shows login/signup buttons

---

### 2. Job Browsing Tests

#### Test 2.1: View All Jobs
**Steps:**
1. Navigate to `/jobs`
2. Observe job listings

**Expected Result:**
- Jobs are displayed in grid
- Each job shows title, location, salary
- Job type and work mode badges visible
- "View Details" button present

#### Test 2.2: Search Jobs
**Steps:**
1. Go to `/jobs`
2. Enter "Java" in search box
3. Click "Search"

**Expected Result:**
- Only Java-related jobs displayed
- Results count updated
- Jobs match search keyword

#### Test 2.3: Filter Jobs
**Steps:**
1. Go to `/jobs`
2. Select filters:
   - Job Type: "Full Time"
   - Work Mode: "Remote"
   - Location: "Bangalore"
3. Observe results

**Expected Result:**
- Jobs filtered by selected criteria
- Only matching jobs displayed
- Results count updated

#### Test 2.4: View Job Details
**Steps:**
1. Go to `/jobs`
2. Click on any job card
3. View job details page

**Expected Result:**
- Full job description displayed
- Company information shown
- Required skills listed
- Apply form visible (if logged in)

---

### 3. Job Application Tests

#### Test 3.1: Apply for Job (Logged In)
**Steps:**
1. Login as job seeker
2. Navigate to any job details page
3. Fill application form:
   - Resume URL: "https://example.com/resume.pdf"
   - Cover Letter: "I am interested..."
4. Click "Submit Application"

**Expected Result:**
- Success message displayed
- Application submitted
- Can view in "My Applications"

#### Test 3.2: Apply for Job (Not Logged In)
**Steps:**
1. Logout if logged in
2. Navigate to any job details page
3. Try to apply

**Expected Result:**
- "Login to Apply" button shown
- Clicking redirects to login page

#### Test 3.3: View My Applications
**Steps:**
1. Login as job seeker
2. Navigate to `/applications`
3. View all applications

**Expected Result:**
- All applications listed
- Status badges displayed
- Application details visible
- Can filter by status

#### Test 3.4: Filter Applications by Status
**Steps:**
1. Go to `/applications`
2. Click different status tabs:
   - All
   - Applied
   - Shortlisted
   - Rejected

**Expected Result:**
- Applications filtered by status
- Count updated for each tab
- Only matching applications shown

---

### 4. Company Tests

#### Test 4.1: Browse Companies
**Steps:**
1. Navigate to `/companies`
2. View company listings

**Expected Result:**
- Companies displayed in grid
- Company logo, name, industry shown
- Location and size visible
- "View Details" button present

#### Test 4.2: Search Companies
**Steps:**
1. Go to `/companies`
2. Enter company name in search
3. Observe results

**Expected Result:**
- Matching companies displayed
- Search works for name and industry

#### Test 4.3: View Company Details
**Steps:**
1. Go to `/companies`
2. Click on any company
3. View company details page

**Expected Result:**
- Company information displayed
- About section visible
- Open positions listed
- Can view job details from company page

---

### 5. Dashboard Tests

#### Test 5.1: View Dashboard
**Steps:**
1. Login as any user
2. Navigate to `/dashboard`

**Expected Result:**
- Welcome message with user name
- Statistics cards displayed
- Recent jobs listed
- Applications summary shown
- Notifications visible

#### Test 5.2: Dashboard Statistics
**Steps:**
1. View dashboard
2. Check statistics cards

**Expected Result:**
- Total applications count
- Active applications count
- Shortlisted count
- Unread notifications count

#### Test 5.3: Quick Actions
**Steps:**
1. View dashboard
2. Click quick action buttons

**Expected Result:**
- "Edit Profile" goes to profile page
- "Browse Jobs" goes to jobs page
- "My Applications" goes to applications page

---

### 6. Profile Tests

#### Test 6.1: View Profile
**Steps:**
1. Login
2. Navigate to `/profile`

**Expected Result:**
- Profile form displayed
- Current user data populated
- Account information shown

#### Test 6.2: Update Profile
**Steps:**
1. Go to `/profile`
2. Update fields:
   - Full Name: "Updated Name"
   - Phone: "+91-9876543210"
   - Location: "Mumbai"
   - Bio: "Test bio"
3. Click "Save Changes"

**Expected Result:**
- Success message displayed
- Profile updated
- Changes reflected immediately

---

### 7. Admin Tests

#### Test 7.1: Admin Dashboard
**Steps:**
1. Login as admin
2. Navigate to `/admin`

**Expected Result:**
- Admin dashboard displayed
- Statistics cards shown
- Reports visible
- Management links present

#### Test 7.2: Manage Users
**Steps:**
1. Login as admin
2. Go to `/admin/users`
3. View user list

**Expected Result:**
- All users listed in table
- User details visible
- Delete button present
- Search functionality works

#### Test 7.3: Delete User
**Steps:**
1. Go to `/admin/users`
2. Click "Delete" on a user
3. Confirm deletion

**Expected Result:**
- Confirmation dialog shown
- User deleted after confirmation
- User removed from list
- Success message displayed

#### Test 7.4: Manage Jobs
**Steps:**
1. Login as admin
2. Go to `/admin/jobs`
3. View job list

**Expected Result:**
- All jobs listed in table
- Job details visible
- Status dropdown present
- Delete button present

#### Test 7.5: Update Job Status
**Steps:**
1. Go to `/admin/jobs`
2. Change job status dropdown
3. Select new status

**Expected Result:**
- Status updated immediately
- Success message displayed
- Change reflected in list

#### Test 7.6: Manage Applications
**Steps:**
1. Login as admin
2. Go to `/admin/applications`
3. View applications list

**Expected Result:**
- All applications listed
- Application details visible
- Status dropdown present
- Can update status

---

### 8. Navigation Tests

#### Test 8.1: Navbar Links
**Steps:**
1. Click each navbar link
2. Verify navigation

**Expected Result:**
- All links work correctly
- Active page highlighted
- Proper redirects

#### Test 8.2: Protected Routes
**Steps:**
1. Logout
2. Try to access `/dashboard`
3. Try to access `/profile`
4. Try to access `/admin`

**Expected Result:**
- Redirected to login page
- Cannot access without authentication

#### Test 8.3: Role-Based Access
**Steps:**
1. Login as non-admin user
2. Try to access `/admin`

**Expected Result:**
- Redirected to home page
- Admin routes not accessible

---

### 9. API Integration Tests

#### Test 9.1: API Connection (Services Running)
**Steps:**
1. Start all microservices
2. Start frontend
3. Login and browse

**Expected Result:**
- "Connected to API" message shown
- Real data from services
- All operations work

#### Test 9.2: Seed Data Fallback (Services Not Running)
**Steps:**
1. Stop all microservices
2. Start only frontend
3. Login and browse

**Expected Result:**
- "Using demo data" message shown
- Seed data displayed
- All features work with mock data

#### Test 9.3: Mixed Mode
**Steps:**
1. Start only some services
2. Use the application

**Expected Result:**
- Available services used
- Unavailable services fall back to seed data
- Appropriate status messages shown

---

### 10. Responsive Design Tests

#### Test 10.1: Mobile View
**Steps:**
1. Open DevTools
2. Toggle device toolbar
3. Select mobile device
4. Navigate through app

**Expected Result:**
- Layout adapts to mobile
- All features accessible
- Touch-friendly buttons
- Readable text

#### Test 10.2: Tablet View
**Steps:**
1. Set viewport to tablet size
2. Navigate through app

**Expected Result:**
- Layout adapts appropriately
- Grid layouts adjust
- Navigation works

#### Test 10.3: Desktop View
**Steps:**
1. Use full desktop viewport
2. Navigate through app

**Expected Result:**
- Full layout displayed
- Optimal use of space
- All features visible

---

### 11. Error Handling Tests

#### Test 11.1: Invalid Login
**Steps:**
1. Go to `/login`
2. Enter wrong credentials
3. Click "Login"

**Expected Result:**
- Error message displayed
- User not logged in
- Can retry

#### Test 11.2: Network Error
**Steps:**
1. Disconnect internet
2. Try to perform actions

**Expected Result:**
- Graceful error handling
- Falls back to seed data
- User informed of issue

#### Test 11.3: 404 Page
**Steps:**
1. Navigate to `/invalid-route`

**Expected Result:**
- 404 page displayed
- "Go Home" button present
- Can navigate back

---

### 12. Performance Tests

#### Test 12.1: Page Load Time
**Steps:**
1. Open DevTools Network tab
2. Navigate to different pages
3. Check load times

**Expected Result:**
- Pages load quickly
- No unnecessary requests
- Efficient resource loading

#### Test 12.2: Search Performance
**Steps:**
1. Go to jobs page
2. Type in search box
3. Observe response time

**Expected Result:**
- Search responds quickly
- No lag in typing
- Results update smoothly

---

## Test Checklist

### Pre-Testing Setup
- [ ] Node.js installed
- [ ] Dependencies installed (`npm install`)
- [ ] Frontend running (`npm run dev`)
- [ ] Browser DevTools open

### Authentication
- [ ] Registration works
- [ ] Login works
- [ ] Logout works
- [ ] Token persists
- [ ] Protected routes work

### Job Features
- [ ] Browse jobs
- [ ] Search jobs
- [ ] Filter jobs
- [ ] View job details
- [ ] Apply for jobs

### Application Management
- [ ] View applications
- [ ] Filter applications
- [ ] Track status
- [ ] View details

### Company Features
- [ ] Browse companies
- [ ] Search companies
- [ ] View company details
- [ ] View company jobs

### User Features
- [ ] View dashboard
- [ ] Update profile
- [ ] View notifications

### Admin Features
- [ ] Admin dashboard
- [ ] Manage users
- [ ] Manage jobs
- [ ] Manage applications
- [ ] View reports

### Technical
- [ ] API integration works
- [ ] Seed data fallback works
- [ ] Responsive design works
- [ ] Error handling works
- [ ] Navigation works

---

## Bug Reporting Template

```
**Bug Title:** Brief description

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Environment:**
- Browser: Chrome/Firefox/Safari
- OS: Windows/Mac/Linux
- Frontend Version: 1.0.0
- API Status: Connected/Seed Data

**Screenshots:**
Attach if applicable

**Console Errors:**
Copy any errors from browser console
```

---

## Testing Tools

### Browser DevTools
- **Console:** Check for errors
- **Network:** Monitor API calls
- **Application:** Check localStorage
- **Elements:** Inspect DOM

### React DevTools
- Install React DevTools extension
- Inspect component tree
- Check props and state

### Testing Commands
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Automated Testing (Future)

Consider adding:
- Unit tests with Jest
- Component tests with React Testing Library
- E2E tests with Cypress or Playwright
- API integration tests

---

## Test Results Documentation

Create a test results document:
```
Test Date: [Date]
Tester: [Name]
Environment: [Dev/Prod]
API Status: [Connected/Seed]

Results:
✅ Passed: X tests
❌ Failed: Y tests
⚠️ Warnings: Z issues

Details:
[List of test results]
```

---

**Happy Testing! 🧪**
