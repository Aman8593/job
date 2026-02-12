# Job Microservice - Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### Step 1: Create Database
```sql
CREATE DATABASE jobdb;
```

### Step 2: Update Database Credentials (if needed)
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### Step 3: Build and Run
```bash
# Build the project
mvn clean package -DskipTests

# Run the application
java -jar target/job-microservice-0.0.1-SNAPSHOT.jar
```

Or simply:
```bash
mvn spring-boot:run
```

### Step 4: Verify Service is Running
Open browser or use curl:
```bash
curl http://localhost:8082/api/auth/public/health
```

Expected response: `Job Service is running`

## 🧪 Testing Without Other Services

### Option A: Disable JWT Authentication (Easiest for Testing)

1. Open `src/main/java/com/job/microservice/security/SecurityConfig.java`

2. Replace the authorization configuration:
```java
// Comment out this:
// http.authorizeHttpRequests(auth -> auth
//     .requestMatchers("/api/auth/**", "/actuator/**").permitAll()
//     .anyRequest().authenticated()
// );

// Add this instead:
http.authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
```

3. Restart the application

4. Now you can test all endpoints without JWT token!

### Option B: Use Mock JWT Token

Keep JWT enabled but use a simple test token generator.

## 📝 Quick Test with Postman

### 1. Import Collection
- Open Postman
- Click Import
- Select `Job-MS-Postman-Collection.json`

### 2. Set Variables
- Click on "Job Microservice API" collection
- Go to Variables tab
- Set `base_url` to `http://localhost:8082`

### 3. Test Endpoints

#### Without Authentication (if disabled):
1. Health Check → Should return "Job Service is running"
2. Get All Jobs → Should return empty array `[]`
3. Create Job → Use this JSON:
```json
{
  "title": "Test Job",
  "description": "This is a test job",
  "minSalary": "10 LPA",
  "maxSalary": "15 LPA",
  "location": "Bangalore",
  "experience": 2,
  "workMode": "REMOTE",
  "jobType": "FULL_TIME",
  "status": "ACTIVE"
}
```

## 🔧 Common Issues & Solutions

### Issue: Port 8082 already in use
**Solution**: Change port in `application.properties`:
```properties
server.port=8083
```

### Issue: Cannot connect to database
**Solution**: 
1. Check MySQL is running: `mysql -u root -p`
2. Verify database exists: `SHOW DATABASES;`
3. Check credentials in application.properties

### Issue: Company not found when creating job
**Solution**: 
- Either start Company Service on port 8081
- Or create jobs without company validation (modify code temporarily)
- Or use `companyId=0` for testing

### Issue: Eureka connection errors
**Solution**: Disable Eureka in `application.properties`:
```properties
eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false
```

## 📊 Database Tables

After first run, check tables were created:
```sql
USE jobdb;
SHOW TABLES;
DESCRIBE job;
```

Expected tables:
- `job` - Main job postings table

## 🎯 Sample Test Flow

### 1. Create a Job
```bash
curl -X POST http://localhost:8082/api/admin/jobs?companyId=1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Java Developer",
    "description": "Looking for Java developer",
    "minSalary": "12 LPA",
    "maxSalary": "18 LPA",
    "location": "Bangalore",
    "experience": 3,
    "workMode": "HYBRID",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'
```

### 2. Get All Jobs
```bash
curl http://localhost:8082/api/jobs/
```

### 3. Search Jobs
```bash
curl http://localhost:8082/api/jobs/search?keyword=java
```

### 4. Get Job by ID
```bash
curl http://localhost:8082/api/jobs/1
```

### 5. Update Job
```bash
curl -X PUT http://localhost:8082/api/admin/jobs/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Java Developer",
    "description": "Updated description",
    "minSalary": "15 LPA",
    "maxSalary": "22 LPA",
    "location": "Bangalore",
    "experience": 5,
    "workMode": "REMOTE",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'
```

### 6. Delete Job
```bash
curl -X DELETE http://localhost:8082/api/admin/jobs/1
```

## 🔐 Testing with JWT (Full Flow)

If you have User Service running on port 5454:

### 1. Login
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. Copy the token from response

### 3. Use token in requests
```bash
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📚 Next Steps

1. ✅ Service is running
2. ✅ Database is connected
3. ✅ Basic CRUD operations work
4. 🔄 Integrate with Company Service
5. 🔄 Integrate with User Service
6. 🔄 Enable Kafka for events
7. 🔄 Add Zipkin for tracing

## 💡 Pro Tips

1. Use Postman environment variables for base_url and jwt_token
2. Keep a test database separate from production
3. Use `-DskipTests` to speed up builds during development
4. Check logs in console for debugging
5. Use `spring.jpa.show-sql=true` to see SQL queries

## 📞 Need Help?

Check these files:
- `TESTING_GUIDE.md` - Detailed testing instructions
- `JWT_JWT_FIXES.md` - JWT configuration details
- `KAFKA_JWT_SETUP.md` - Kafka setup guide
- Application logs in console

Happy Testing! 🎉
