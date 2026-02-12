# Job Microservice - Testing Guide

## Prerequisites

### 1. Database Setup
Create the MySQL database:
```sql
CREATE DATABASE jobdb;
USE jobdb;
```

The tables will be auto-created by Hibernate when you start the application.

### 2. Required Services
For full functionality, you need these services running:
- **MySQL Database** (port 3306)
- **Eureka Server** (port 8761) - Optional for testing
- **Company Service** (port 8081) - Required for job-company integration
- **User Service** (port 5454) - Required for authentication

### 3. Configuration
The application is configured in `application.properties`:
- Server Port: 8082
- Database: jobdb
- JWT Secret: Configured for token validation
- Kafka: Disabled for local testing
- Zipkin: Disabled for local testing

## Running the Application

### Option 1: Using Maven
```bash
cd job-ms/job-ms
mvn spring-boot:run
```

### Option 2: Using JAR
```bash
cd job-ms/job-ms
mvn clean package -DskipTests
java -jar target/job-microservice-0.0.1-SNAPSHOT.jar
```

### Option 3: With Custom Profile
```bash
mvn spring-boot:run -Dspring-boot.run.arguments=--spring.profiles.active=local
```

## Testing Without User Service

If you don't have the User Service running, you can disable JWT authentication temporarily:

1. Comment out the JWT filter in `SecurityConfig.java`
2. Or modify `SecurityConfig.java` to permit all requests:
```java
http.authorizeHttpRequests(auth -> auth.anyRequest().permitAll())
```

## API Endpoints

### Public Endpoints (No Authentication Required)

#### 1. Health Check
```
GET http://localhost:8082/api/auth/public/health
```

#### 2. Actuator Health
```
GET http://localhost:8082/actuator/health
```

### Authentication Endpoints

#### 3. Register User (Requires User Service)
```
POST http://localhost:8082/api/auth/register
Content-Type: application/json

{
  "userId": "user123",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

#### 4. Login User (Requires User Service)
```
POST http://localhost:8082/api/auth/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "userId": "user123",
  "email": "john.doe@example.com",
  "message": "Login successful"
}
```

#### 5. Validate Token
```
POST http://localhost:8082/api/auth/validate
Authorization: Bearer <your-jwt-token>
```

### Job Endpoints (Require Authentication)

#### 6. Get All Jobs
```
GET http://localhost:8082/api/jobs/
Authorization: Bearer <your-jwt-token>
```

#### 7. Get Job by ID
```
GET http://localhost:8082/api/jobs/1
Authorization: Bearer <your-jwt-token>
```

#### 8. Search Jobs by Keyword
```
GET http://localhost:8082/api/jobs/search?keyword=java
Authorization: Bearer <your-jwt-token>
```

#### 9. Get Jobs by Company
```
GET http://localhost:8082/api/jobs/companies/1?isFullTime=true&isPartTime=false&isInternship=false
Authorization: Bearer <your-jwt-token>
```

### Admin Job Endpoints (Require Authentication)

#### 10. Create Job
```
POST http://localhost:8082/api/admin/jobs?companyId=1
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer...",
  "minSalary": "15 LPA",
  "maxSalary": "25 LPA",
  "location": "Bangalore",
  "experience": 5,
  "workMode": "HYBRID",
  "jobType": "FULL_TIME",
  "status": "ACTIVE"
}
```

#### 11. Update Job
```
PUT http://localhost:8082/api/admin/jobs/1
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "Senior Java Developer (Updated)",
  "description": "Updated description...",
  "minSalary": "18 LPA",
  "maxSalary": "28 LPA",
  "location": "Bangalore/Remote",
  "experience": 5,
  "workMode": "REMOTE",
  "jobType": "FULL_TIME",
  "status": "ACTIVE"
}
```

#### 12. Update Job Status
```
PUT http://localhost:8082/api/admin/jobs/1/status?status=CLOSED
Authorization: Bearer <your-jwt-token>
```

#### 13. Delete Job
```
DELETE http://localhost:8082/api/admin/jobs/1
Authorization: Bearer <your-jwt-token>
```

## Testing with Postman

### Step 1: Import Collection
Import the `Job-MS-Postman-Collection.json` file into Postman.

### Step 2: Set Environment Variables
Create a new environment in Postman with these variables:
- `base_url`: http://localhost:8082
- `jwt_token`: (will be set after login)
- `company_id`: 1 (or your test company ID)

### Step 3: Test Flow

1. **Health Check**: Verify service is running
2. **Login**: Get JWT token (save it to environment variable)
3. **Get All Jobs**: Test with JWT token
4. **Create Job**: Create a test job
5. **Get Job by ID**: Verify created job
6. **Update Job**: Modify the job
7. **Search Jobs**: Test search functionality
8. **Delete Job**: Clean up test data

## Sample Test Data

### Job Types
- `FULL_TIME`
- `PART_TIME`
- `INTERNSHIP`
- `CONTRACT`

### Work Modes
- `REMOTE`
- `ONSITE`
- `HYBRID`

### Job Status
- `ACTIVE`
- `CLOSED`
- `DRAFT`

## Troubleshooting

### Issue 1: Connection Refused
**Problem**: Cannot connect to database
**Solution**: 
- Verify MySQL is running
- Check database credentials in application.properties
- Ensure jobdb database exists

### Issue 2: 401 Unauthorized
**Problem**: JWT token not working
**Solution**:
- Verify token is not expired
- Check Authorization header format: `Bearer <token>`
- Ensure JWT secret matches across services

### Issue 3: Company Not Found
**Problem**: Cannot create job - company not found
**Solution**:
- Ensure Company Service is running on port 8081
- Create a company first using Company Service
- Use valid companyId in job creation

### Issue 4: Eureka Connection Error
**Problem**: Cannot register with Eureka
**Solution**:
- Start Eureka Server on port 8761
- Or disable Eureka in application.properties:
```properties
eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false
```

## Database Verification

Check if tables are created:
```sql
USE jobdb;
SHOW TABLES;
SELECT * FROM job;
```

## Logs

Check application logs for debugging:
- Spring Boot logs are printed to console
- Look for JWT validation messages
- Check for Feign client errors (Company Service calls)

## Next Steps

1. Test all CRUD operations
2. Verify JWT authentication flow
3. Test integration with Company Service
4. Test search and filter functionality
5. Verify database persistence

## Support

For issues or questions:
- Check application logs
- Verify all required services are running
- Ensure database is accessible
- Check JWT token validity
