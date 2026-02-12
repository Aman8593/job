# Job Microservice - Complete Testing Setup

## 🎯 Overview

The Job Microservice has been debugged and is ready for local testing. All compilation errors have been fixed, and comprehensive testing documentation has been created.

## 📁 New Files Created

1. **FIXES_APPLIED.md** - Detailed list of all fixes applied
2. **TESTING_GUIDE.md** - Comprehensive testing instructions
3. **QUICK_START.md** - Quick 5-minute setup guide
4. **Job-MS-Postman-Collection.json** - Complete Postman API collection
5. **start-service.bat** - Windows startup script
6. **database-setup.sql** - Database setup and sample queries
7. **README_TESTING.md** - This file

## 🚀 Quick Start (3 Steps)

### Step 1: Setup Database
```sql
CREATE DATABASE jobdb;
```

Or run the SQL script:
```bash
mysql -u root -p < database-setup.sql
```

### Step 2: Start the Service
```bash
# Option A: Using the startup script
start-service.bat

# Option B: Using Maven
mvn spring-boot:run

# Option C: Build and run JAR
mvn clean package -DskipTests
java -jar target/job-microservice-0.0.1-SNAPSHOT.jar
```

### Step 3: Test the Service
```bash
# Health check
curl http://localhost:8082/api/auth/public/health
```

Expected response: `Job Service is running`

## 📊 Service Information

- **Port**: 8082
- **Database**: jobdb (MySQL)
- **Base URL**: http://localhost:8082
- **Health Endpoint**: /api/auth/public/health
- **Actuator**: /actuator/health

## 🧪 Testing Options

### Option 1: Postman (Recommended)
1. Import `Job-MS-Postman-Collection.json` into Postman
2. Set environment variable `base_url` = `http://localhost:8082`
3. Run the requests in order:
   - Health Check
   - Create Job
   - Get All Jobs
   - Get Job by ID
   - Update Job
   - Delete Job

### Option 2: cURL Commands

#### Create a Job
```bash
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Java Developer\",\"description\":\"Looking for Java developer\",\"minSalary\":\"12 LPA\",\"maxSalary\":\"18 LPA\",\"location\":\"Bangalore\",\"experience\":3,\"workMode\":\"HYBRID\",\"jobType\":\"FULL_TIME\",\"status\":\"ACTIVE\"}"
```

#### Get All Jobs
```bash
curl http://localhost:8082/api/jobs/
```

#### Search Jobs
```bash
curl "http://localhost:8082/api/jobs/search?keyword=java"
```

#### Get Job by ID
```bash
curl http://localhost:8082/api/jobs/1
```

#### Update Job
```bash
curl -X PUT http://localhost:8082/api/admin/jobs/1 \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Senior Java Developer\",\"description\":\"Updated\",\"minSalary\":\"15 LPA\",\"maxSalary\":\"22 LPA\",\"location\":\"Bangalore\",\"experience\":5,\"workMode\":\"REMOTE\",\"jobType\":\"FULL_TIME\",\"status\":\"ACTIVE\"}"
```

#### Delete Job
```bash
curl -X DELETE http://localhost:8082/api/admin/jobs/1
```

### Option 3: Browser
Open these URLs in your browser:
- Health: http://localhost:8082/api/auth/public/health
- Actuator: http://localhost:8082/actuator/health
- All Jobs: http://localhost:8082/api/jobs/

## 🔐 Authentication Notes

### For Testing WITHOUT User Service:

The service has JWT authentication configured but you can disable it for testing:

1. Open `src/main/java/com/job/microservice/security/SecurityConfig.java`
2. Find this line:
```java
http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**", "/actuator/**").permitAll()
    .anyRequest().authenticated()
);
```
3. Replace with:
```java
http.authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
```
4. Restart the service

Now all endpoints work without JWT token!

### For Testing WITH User Service:

If you have User Service running on port 5454:

1. Login to get token:
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

2. Use the token in subsequent requests:
```bash
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📋 API Endpoints Summary

### Public Endpoints (No Auth Required)
- `GET /api/auth/public/health` - Health check
- `GET /actuator/health` - Actuator health

### Auth Endpoints (Require User Service)
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/validate` - Validate token

### Job Endpoints (Protected)
- `GET /api/jobs/` - Get all jobs
- `GET /api/jobs/{id}` - Get job by ID
- `GET /api/jobs/search?keyword=` - Search jobs
- `GET /api/jobs/companies/{companyId}` - Get jobs by company

### Admin Endpoints (Protected)
- `POST /api/admin/jobs?companyId=` - Create job
- `PUT /api/admin/jobs/{id}` - Update job
- `PUT /api/admin/jobs/{id}/status?status=` - Update status
- `DELETE /api/admin/jobs/{id}` - Delete job

## 🗄️ Database Verification

After creating some jobs, verify in MySQL:

```sql
USE jobdb;

-- Show tables
SHOW TABLES;

-- View all jobs
SELECT * FROM job;

-- Count jobs
SELECT COUNT(*) FROM job;

-- View active jobs
SELECT id, title, location, status FROM job WHERE status = 'ACTIVE';
```

## 🔧 Configuration

### Database Configuration
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/jobdb
spring.datasource.username=root
spring.datasource.password=your_password
```

### Port Configuration
```properties
server.port=8082
```

### Disable Eureka (for standalone testing)
```properties
eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false
```

## 📝 Sample Test Data

### Job Types
- `FULL_TIME` - Full-time position
- `PART_TIME` - Part-time position
- `INTERNSHIP` - Internship
- `CONTRACT` - Contract position

### Work Modes
- `REMOTE` - Work from home
- `ONSITE` - Office-based
- `HYBRID` - Mix of remote and office

### Job Status
- `ACTIVE` - Job is open for applications
- `CLOSED` - Job is closed
- `DRAFT` - Job is in draft state

### Sample Job JSON
```json
{
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer with 5+ years of experience in Spring Boot, Microservices, and REST APIs.",
  "minSalary": "15 LPA",
  "maxSalary": "25 LPA",
  "location": "Bangalore",
  "experience": 5,
  "workMode": "HYBRID",
  "jobType": "FULL_TIME",
  "status": "ACTIVE"
}
```

## ❗ Troubleshooting

### Service won't start
1. Check if port 8082 is available: `netstat -ano | findstr :8082`
2. Check MySQL is running: `mysql -u root -p`
3. Verify database exists: `SHOW DATABASES;`
4. Check application logs for errors

### Cannot connect to database
1. Verify MySQL credentials in application.properties
2. Create database: `CREATE DATABASE jobdb;`
3. Test connection: `mysql -u root -p jobdb`

### Build fails
1. Clean Maven cache: `mvn clean`
2. Update dependencies: `mvn dependency:resolve`
3. Check Java version: `java -version` (should be 17)

### Eureka errors (can be ignored)
1. Disable Eureka in application.properties
2. Or start Eureka Server on port 8761

## 📚 Documentation Files

- **FIXES_APPLIED.md** - What was fixed and how
- **TESTING_GUIDE.md** - Detailed testing instructions
- **QUICK_START.md** - Quick setup guide
- **JWT_JWT_FIXES.md** - JWT configuration details
- **KAFKA_JWT_SETUP.md** - Kafka setup guide

## ✅ Verification Checklist

- [ ] MySQL is running
- [ ] Database `jobdb` is created
- [ ] Service starts without errors
- [ ] Health endpoint returns success
- [ ] Can create a job
- [ ] Can retrieve jobs
- [ ] Can update a job
- [ ] Can delete a job
- [ ] Can search jobs
- [ ] Database shows created records

## 🎉 Success Indicators

You'll know everything is working when:
1. ✅ Service starts with "Started JobMicroserviceApplication" message
2. ✅ Health endpoint returns "Job Service is running"
3. ✅ You can create a job via POST request
4. ✅ Created job appears in GET all jobs
5. ✅ Database shows the job record

## 💡 Pro Tips

1. Use Postman environment variables for easy testing
2. Keep the service running while testing
3. Check console logs for debugging
4. Use `spring.jpa.show-sql=true` to see SQL queries
5. Test one endpoint at a time
6. Verify in database after each operation

## 🚀 Next Steps

After successful local testing:
1. ✅ Integrate with Company Service (port 8081)
2. ✅ Integrate with User Service (port 5454)
3. ✅ Enable Kafka for event streaming
4. ✅ Add Zipkin for distributed tracing
5. ✅ Deploy to Docker/Kubernetes

## 📞 Support

If you encounter issues:
1. Check the TESTING_GUIDE.md for detailed instructions
2. Review application logs in console
3. Verify all prerequisites are met
4. Check database connectivity
5. Ensure correct port configuration

---

**Happy Testing! 🎊**

The Job Microservice is fully debugged and ready for your local testing. Follow the Quick Start guide and you'll be up and running in minutes!
