# Job Microservice - Complete Testing Guide
## JWT, Kafka, Docker & Service Integration

---

## 🎯 Overview

This guide covers complete testing of the Job Microservice with:
- ✅ JWT Authentication
- ✅ Kafka Event Streaming
- ✅ Docker Deployment
- ✅ Company Service Integration
- ✅ User Service Integration

---

## 📋 Prerequisites

### Required Services:
1. **MySQL** (Port 3306) - Database
2. **Kafka** (Port 9092) - Event streaming
3. **Zookeeper** (Port 2181) - Kafka coordination
4. **Eureka** (Port 8761) - Service discovery
5. **Company Service** (Port 8081) - Company data
6. **User Service** (Port 5454) - Authentication

### Quick Start Options:

#### Option A: Docker Compose (Recommended)
```bash
cd job-ms/job-ms
docker-compose up -d
```

#### Option B: Manual Setup
```bash
# Start MySQL
# Start Kafka & Zookeeper
# Start Eureka
# Start Company Service
# Start User Service
# Start Job Service
mvn spring-boot:run
```

---

## 🔐 JWT Authentication Testing

### Understanding JWT Flow

```
1. User/Employer → Login Request → User Service
2. User Service → Validates Credentials → Returns JWT Token
3. User/Employer → API Request + JWT Token → Job Service
4. Job Service → Validates JWT → Processes Request
```

### Step 1: Register/Login

#### Register New User (Employer)
```bash
curl -X POST http://localhost:8082/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "emp001",
    "email": "employer@techcorp.com",
    "password": "SecurePass123",
    "fullName": "John Employer",
    "role": "EMPLOYER"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJlbXAwMDEiLCJlbWFpbCI6ImVtcGxveWVyQHRlY2hjb3JwLmNvbSIsImlhdCI6MTcwOTM3NjAwMCwiZXhwIjoxNzA5NDYyNDAwfQ.xyz...",
  "type": "Bearer",
  "userId": "emp001",
  "email": "employer@techcorp.com",
  "message": "User registered successfully"
}
```

#### Login Existing User
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employer@techcorp.com",
    "password": "SecurePass123"
  }'
```

**Save the token for subsequent requests!**

### Step 2: Use JWT Token

#### Get All Jobs (Protected Endpoint)
```bash
curl -X GET http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

#### Create Job (Protected Endpoint)
```bash
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Java Developer",
    "description": "5+ years experience required",
    "minSalary": "15 LPA",
    "maxSalary": "25 LPA",
    "location": "Bangalore",
    "experience": 5,
    "workMode": "HYBRID",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'
```

### Step 3: Validate Token

```bash
curl -X POST http://localhost:8082/api/auth/validate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response:** `true` (if valid) or `false` (if invalid/expired)

---

## 📨 Kafka Event Testing

### Understanding Kafka Events

When you perform operations on jobs, events are published to Kafka:

| Operation | Event Type | Kafka Topic |
|-----------|------------|-------------|
| Create Job | JOB_CREATED | job-events-topic |
| Update Job | JOB_UPDATED | job-events-topic |
| Delete Job | JOB_DELETED | job-events-topic |
| Publish Job | JOB_PUBLISHED | job-events-topic |
| Close Job | JOB_CLOSED | job-events-topic |

### Step 1: Start Kafka Consumer (Terminal 1)

```bash
# Using Docker
docker exec -it job-kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic job-events-topic \
  --from-beginning

# Or using local Kafka
kafka-console-consumer.sh \
  --bootstrap-server localhost:9092 \
  --topic job-events-topic \
  --from-beginning
```

### Step 2: Trigger Events (Terminal 2)

#### Create Job (Triggers JOB_CREATED Event)
```bash
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "DevOps Engineer",
    "description": "AWS and Kubernetes expert needed",
    "minSalary": "18 LPA",
    "maxSalary": "30 LPA",
    "location": "Pune",
    "experience": 4,
    "workMode": "REMOTE",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'
```

**Expected Kafka Event:**
```json
{
  "eventId": "evt-12345",
  "eventType": "JOB_CREATED",
  "jobId": 1,
  "companyId": 1,
  "jobTitle": "DevOps Engineer",
  "timestamp": "1709376000000",
  "action": "CREATE",
  "status": "ACTIVE"
}
```

#### Update Job (Triggers JOB_UPDATED Event)
```bash
curl -X PUT http://localhost:8082/api/admin/jobs/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior DevOps Engineer",
    "minSalary": "20 LPA",
    "maxSalary": "35 LPA"
  }'
```

#### Delete Job (Triggers JOB_DELETED Event)
```bash
curl -X DELETE http://localhost:8082/api/admin/jobs/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Step 3: Verify Events in Kafka

You should see events appearing in Terminal 1 (Kafka consumer) in real-time!

### Step 4: Check Kafka Topics

```bash
# List all topics
docker exec -it job-kafka kafka-topics \
  --list \
  --bootstrap-server localhost:9092

# Describe job-events-topic
docker exec -it job-kafka kafka-topics \
  --describe \
  --topic job-events-topic \
  --bootstrap-server localhost:9092
```

---

## 🏢 Company Service Integration Testing

### Why Job-MS Depends on Company Service

Every job MUST be associated with a company. When you:
- **Create a job** → Job-MS calls Company-MS to validate company exists
- **Display jobs** → Job-MS calls Company-MS to fetch company details

### Step 1: Verify Company Service is Running

```bash
curl http://localhost:8081/actuator/health
```

### Step 2: Create a Company (if needed)

```bash
curl -X POST http://localhost:8081/api/companies \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Corp",
    "description": "Leading technology company",
    "location": "Bangalore",
    "website": "https://techcorp.com",
    "logo": "https://techcorp.com/logo.png"
  }'
```

**Response:**
```json
{
  "id": 1,
  "name": "Tech Corp",
  "description": "Leading technology company",
  "location": "Bangalore"
}
```

### Step 3: Create Job with Company ID

```bash
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Java Developer",
    "description": "Spring Boot expert needed",
    "minSalary": "12 LPA",
    "maxSalary": "18 LPA",
    "location": "Bangalore",
    "experience": 3,
    "workMode": "HYBRID",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'
```

### Step 4: Verify Job Includes Company Data

```bash
curl http://localhost:8082/api/jobs/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response (Job + Company Data):**
```json
{
  "jobId": 1,
  "title": "Java Developer",
  "description": "Spring Boot expert needed",
  "minSalary": "12 LPA",
  "maxSalary": "18 LPA",
  "location": "Bangalore",
  "experience": 3,
  "workMode": "HYBRID",
  "jobType": "FULL_TIME",
  "status": "ACTIVE",
  "company": {
    "id": 1,
    "name": "Tech Corp",
    "description": "Leading technology company",
    "location": "Bangalore",
    "website": "https://techcorp.com",
    "logo": "https://techcorp.com/logo.png"
  }
}
```

### Step 5: Test Circuit Breaker

#### Stop Company Service
```bash
# If using Docker
docker-compose stop company-service

# Or kill the process
```

#### Try to Get Jobs
```bash
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Expected Response (Fallback):**
```json
[
  "😥 Uh-oh! We ran into an issue...The service is currently unavailable. Our team is working on resolving the issue as quickly as possible. Please try again later. 🛠️"
]
```

This proves the Circuit Breaker is working!

---

## 🐳 Docker Testing

### Step 1: Build and Start Services

```bash
cd job-ms/job-ms
docker-compose up -d
```

### Step 2: Check Service Status

```bash
docker-compose ps
```

**Expected Output:**
```
NAME              STATUS    PORTS
job-mysql         Up        0.0.0.0:3306->3306/tcp
job-kafka         Up        0.0.0.0:9092->9092/tcp
job-zookeeper     Up        0.0.0.0:2181->2181/tcp
job-eureka        Up        0.0.0.0:8761->8761/tcp
job-service       Up        0.0.0.0:8082->8082/tcp
```

### Step 3: View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f job-service

# Last 50 lines
docker-compose logs --tail=50 job-service
```

### Step 4: Test Health Endpoints

```bash
# Job Service
curl http://localhost:8082/actuator/health

# Eureka
curl http://localhost:8761

# MySQL (from container)
docker exec -it job-mysql mysql -u jobuser -pjobpass -e "SELECT 1"
```

### Step 5: Test Complete Flow in Docker

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  | jq -r '.token')

# 2. Create Job
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Docker Test Job",
    "description": "Testing from Docker",
    "minSalary": "10 LPA",
    "maxSalary": "15 LPA",
    "location": "Remote",
    "experience": 2,
    "workMode": "REMOTE",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }'

# 3. Get Jobs
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🧪 Postman Testing

### Step 1: Import Collection

1. Open Postman
2. Click **Import**
3. Select `Job-MS-Complete-Postman-Collection.json`

### Step 2: Set Environment Variables

Create a new environment with:
```json
{
  "base_url": "http://localhost:8082",
  "user_service_url": "http://localhost:5454",
  "company_service_url": "http://localhost:8081",
  "jwt_token": "",
  "company_id": "1",
  "job_id": "1"
}
```

### Step 3: Run Test Flow

1. **Health Check** → Verify service is running
2. **Login** → Get JWT token (auto-saved to environment)
3. **Create Job** → Creates job and publishes Kafka event
4. **Get All Jobs** → Retrieves jobs with company data
5. **Search Jobs** → Test search functionality
6. **Update Job** → Modifies job and publishes event
7. **Delete Job** → Removes job and publishes event

### Step 4: Monitor Kafka Events

While running Postman tests, keep Kafka consumer running in terminal to see events in real-time!

---

## 📊 Complete Integration Test Scenario

### Scenario: Employer Posts a Job

```
┌─────────────────────────────────────────────────────────┐
│                  Complete Flow Test                      │
└─────────────────────────────────────────────────────────┘

1. Employer Login
   POST /api/auth/login
   ↓
   Returns JWT Token

2. Validate Company Exists
   Job-MS → Company-MS: GET /api/companies/1
   ↓
   Company data returned

3. Create Job
   POST /api/admin/jobs?companyId=1
   Headers: Authorization: Bearer <token>
   ↓
   Job saved to MySQL
   ↓
   Kafka Event Published: JOB_CREATED

4. Job Seeker Searches
   GET /api/jobs/search?keyword=java
   Headers: Authorization: Bearer <token>
   ↓
   Returns jobs with company details

5. Notification Service (Listening to Kafka)
   Receives JOB_CREATED event
   ↓
   Sends email alerts to job seekers
```

### Execute Complete Flow:

```bash
# Terminal 1: Start Kafka Consumer
docker exec -it job-kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic job-events-topic \
  --from-beginning

# Terminal 2: Run Tests
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"employer@example.com","password":"password123"}' \
  | jq -r '.token')

echo "Token: $TOKEN"

# 2. Create Job
JOB_ID=$(curl -s -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Full Stack Developer",
    "description": "React + Node.js expert",
    "minSalary": "12 LPA",
    "maxSalary": "20 LPA",
    "location": "Mumbai",
    "experience": 3,
    "workMode": "HYBRID",
    "jobType": "FULL_TIME",
    "status": "ACTIVE"
  }' | jq -r '.id')

echo "Job ID: $JOB_ID"

# 3. Search Jobs
curl -s http://localhost:8082/api/jobs/search?keyword=developer \
  -H "Authorization: Bearer $TOKEN" | jq

# 4. Update Job
curl -s -X PUT "http://localhost:8082/api/admin/jobs/$JOB_ID" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Full Stack Developer",
    "minSalary": "15 LPA",
    "maxSalary": "25 LPA"
  }' | jq

# 5. Delete Job
curl -s -X DELETE "http://localhost:8082/api/admin/jobs/$JOB_ID" \
  -H "Authorization: Bearer $TOKEN"

# Check Terminal 1 - You should see all Kafka events!
```

---

## ✅ Testing Checklist

### JWT Authentication
- [ ] User can register
- [ ] User can login and receive JWT token
- [ ] JWT token can be validated
- [ ] Protected endpoints reject requests without token
- [ ] Protected endpoints accept requests with valid token
- [ ] Expired tokens are rejected

### Kafka Events
- [ ] JOB_CREATED event published on job creation
- [ ] JOB_UPDATED event published on job update
- [ ] JOB_DELETED event published on job deletion
- [ ] Events contain correct data (jobId, companyId, title)
- [ ] Kafka consumer receives events in real-time

### Company Service Integration
- [ ] Job creation validates company exists
- [ ] Job display includes company details
- [ ] Circuit breaker activates when Company Service is down
- [ ] Fallback message returned on service failure

### Docker Deployment
- [ ] All containers start successfully
- [ ] Health checks pass for all services
- [ ] Job Service registers with Eureka
- [ ] Database connection works
- [ ] Kafka connection works
- [ ] API endpoints accessible from host

### End-to-End Flow
- [ ] Complete employer flow works (login → create job → update → delete)
- [ ] Complete job seeker flow works (login → search → view jobs)
- [ ] All Kafka events published correctly
- [ ] Database persists data correctly
- [ ] Circuit breaker handles failures gracefully

---

## 🐛 Troubleshooting

### JWT Token Issues
```bash
# Check token expiration
echo "YOUR_TOKEN" | cut -d'.' -f2 | base64 -d | jq

# Verify JWT secret matches across services
grep jwt.secret application.properties
```

### Kafka Connection Issues
```bash
# Check Kafka is running
docker-compose ps kafka

# Test Kafka connectivity
docker exec -it job-kafka kafka-broker-api-versions \
  --bootstrap-server localhost:9092
```

### Company Service Connection Issues
```bash
# Check Company Service health
curl http://localhost:8081/actuator/health

# Check Feign client logs
docker-compose logs job-service | grep CompanyClient
```

---

## 🎉 Success Indicators

You'll know everything is working when:
1. ✅ JWT tokens are generated and validated
2. ✅ Kafka events appear in consumer terminal
3. ✅ Jobs include company details
4. ✅ Circuit breaker handles failures
5. ✅ All Docker containers are healthy
6. ✅ Postman tests pass completely

---

**Your Job Microservice is now fully integrated and production-ready!** 🚀
