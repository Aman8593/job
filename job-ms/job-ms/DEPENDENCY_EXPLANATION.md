# Job Microservice - Service Dependencies Explained

## 🔗 Why Job-MS Depends on Company Service

### Overview
The Job Microservice has a **critical dependency** on the Company Service because every job posting must be associated with a company. This is a fundamental business requirement in any job portal.

---

## 📊 Dependency Architecture

```
┌─────────────────┐
│   User Service  │ (Port 5454)
│  (Auth & Users) │
└────────┬────────┘
         │ JWT Token
         │ Validation
         ▼
┌─────────────────┐      ┌──────────────────┐
│  Job Service    │◄────►│ Company Service  │ (Port 8081)
│  (Port 8082)    │      │  (Company Data)  │
└─────────────────┘      └──────────────────┘
         │
         │ Kafka Events
         ▼
┌─────────────────┐
│  Kafka Broker   │ (Port 9092)
│  (Job Events)   │
└─────────────────┘
```

---

## 🏢 Company Service Dependency - Detailed Explanation

### 1. **Data Relationship**
Every job posting MUST have:
- Company ID (Foreign Key)
- Company Name
- Company Logo
- Company Location
- Company Description

**Example Job Record:**
```json
{
  "id": 1,
  "title": "Senior Java Developer",
  "companyId": 101,  // ← Links to Company Service
  "location": "Bangalore",
  "salary": "15-25 LPA"
}
```

### 2. **Why Not Store Company Data in Job-MS?**

❌ **Bad Approach** (Storing company data in Job-MS):
- Data duplication
- Inconsistency when company updates
- Violates microservices principles
- Difficult to maintain

✅ **Good Approach** (Fetching from Company Service):
- Single source of truth
- Real-time company data
- Loose coupling
- Easy to scale

### 3. **How Job-MS Uses Company Service**

#### A. When Creating a Job
```java
// JobServiceImplementation.java
@Override
public Job createJob(Job job, Long companyId) {
    // Step 1: Validate company exists (via CompanyClient)
    Company company = companyClient.getCompany(companyId);
    
    // Step 2: If company exists, create job
    job.setCompanyId(companyId);
    jobRepository.save(job);
    
    return job;
}
```

**Flow:**
1. Employer creates job with companyId
2. Job-MS calls Company-MS: `GET /api/companies/{companyId}`
3. If company exists → Job created
4. If company not found → Error returned

#### B. When Displaying Jobs
```java
// JobServiceImplementation.java
private JobDTO convertToDto(Job job) {
    // Fetch company details for each job
    Company company = companyClient.getCompany(job.getCompanyId());
    
    // Combine job + company data
    JobDTO jobWithCompanyDTO = JobMapper.mapToJobWithCompanyDTO(job, company);
    
    return jobWithCompanyDTO;
}
```

**What Users See:**
```json
{
  "jobId": 1,
  "title": "Senior Java Developer",
  "salary": "15-25 LPA",
  "company": {
    "id": 101,
    "name": "Tech Corp",
    "logo": "https://...",
    "location": "Bangalore",
    "description": "Leading tech company"
  }
}
```

### 4. **Feign Client Integration**

**CompanyClient.java:**
```java
@FeignClient(name = "company-service", url = "http://localhost:8081")
public interface CompanyClient {
    @GetMapping("/api/companies/{id}")
    Company getCompany(@PathVariable("id") Long companyId);
}
```

**What This Does:**
- Makes HTTP call to Company Service
- Fetches company details
- Returns Company object
- Handles errors with Circuit Breaker

### 5. **Circuit Breaker Pattern**

Job-MS uses **Resilience4j** to handle Company Service failures:

```java
@Retry(name = "companyBreaker", fallbackMethod = "companyBreakerFallBack")
@CircuitBreaker(name = "companyBreaker", fallbackMethod = "companyBreakerFallBack")
@RateLimiter(name = "companyBreaker", fallbackMethod = "companyBreakerFallBack")
public List<JobDTO> findAll() {
    // Calls Company Service
}

public List<String> companyBreakerFallBack(Throwable throwable) {
    return List.of("Company service unavailable. Please try again later.");
}
```

**Benefits:**
- If Company Service is down, Job-MS doesn't crash
- Returns friendly error message
- Prevents cascading failures
- Auto-retries failed requests

---

## 👤 User Service Dependency

### Why Job-MS Depends on User Service

### 1. **Authentication & Authorization**
- Users must login to search jobs
- Employers must login to post jobs
- JWT tokens validate user identity

### 2. **User Roles**
- **Job Seeker**: Can search and apply for jobs
- **Employer**: Can post, update, delete jobs
- **Admin**: Can manage all jobs

### 3. **How It Works**

#### Login Flow:
```
1. User → POST /api/auth/login (User Service)
2. User Service → Returns JWT Token
3. User → Calls Job-MS with JWT Token
4. Job-MS → Validates token with JwtProvider
5. Job-MS → Returns job data
```

#### UserClient Integration:
```java
@FeignClient(name = "user-service", url = "http://localhost:5454")
public interface UserClient {
    @PostMapping("/api/auth/login")
    ResponseEntity<AuthResponse> login(@RequestBody AuthRequest authRequest);
    
    @PostMapping("/api/auth/validate")
    ResponseEntity<Boolean> validateToken(@RequestHeader("Authorization") String token);
}
```

---

## 📨 Kafka Dependency (Event-Driven)

### Why Kafka?

### 1. **Asynchronous Communication**
When a job is created/updated/deleted, other services need to know:
- **Notification Service**: Send alerts to job seekers
- **Analytics Service**: Track job posting trends
- **Email Service**: Send job alerts

### 2. **Event Types**
```java
- JOB_CREATED: New job posted
- JOB_UPDATED: Job details changed
- JOB_DELETED: Job removed
- JOB_PUBLISHED: Job made active
- JOB_CLOSED: Job no longer accepting applications
```

### 3. **How It Works**

#### Publishing Events:
```java
// JobEventProducer.java
public void publishJobCreated(Long jobId, Long companyId, String jobTitle) {
    JobEvent event = new JobEvent();
    event.setEventType("JOB_CREATED");
    event.setJobId(jobId);
    event.setCompanyId(companyId);
    event.setJobTitle(jobTitle);
    
    kafkaTemplate.send("job-events-topic", event);
}
```

#### Consuming Events:
```java
// JobEventConsumer.java
@KafkaListener(topics = "job-events-topic", groupId = "job-service-group")
public void consumeJobEvent(JobEvent jobEvent) {
    switch (jobEvent.getEventType()) {
        case "JOB_CREATED":
            handleJobCreated(jobEvent);
            break;
        // ... other cases
    }
}
```

---

## 🔄 Complete Flow Example

### Scenario: Employer Posts a Job

```
1. Employer Login
   User → User Service → JWT Token

2. Create Job Request
   Employer → Job Service (with JWT)
   POST /api/admin/jobs?companyId=101
   Headers: Authorization: Bearer <token>

3. Job Service Validates
   - Validates JWT token
   - Checks if user is employer
   - Validates company exists (calls Company Service)

4. Job Service Creates Job
   - Saves job in database
   - Publishes JOB_CREATED event to Kafka

5. Other Services React
   - Notification Service: Sends alerts to job seekers
   - Email Service: Sends job alert emails
   - Analytics Service: Updates statistics

6. Response to Employer
   Job Service → Returns created job with company details
```

---

## 🎯 Summary

| Service | Purpose | Why Needed |
|---------|---------|------------|
| **Company Service** | Company data | Every job needs company info |
| **User Service** | Authentication | Secure access control |
| **Kafka** | Event streaming | Notify other services |
| **MySQL** | Data storage | Persist job data |
| **Eureka** | Service discovery | Find services dynamically |

---

## 🚀 Testing Dependencies

### Test Without Company Service:
```java
// Mock the CompanyClient
@MockBean
private CompanyClient companyClient;

when(companyClient.getCompany(1L))
    .thenReturn(new Company(1L, "Test Company"));
```

### Test Without User Service:
```java
// Disable JWT in SecurityConfig
http.authorizeHttpRequests(auth -> auth.anyRequest().permitAll());
```

### Test Without Kafka:
```properties
# application.properties
spring.kafka.enabled=false
```

---

## 📝 Key Takeaways

1. **Company Service** = Required for job-company relationship
2. **User Service** = Required for authentication
3. **Kafka** = Optional but recommended for scalability
4. **Circuit Breaker** = Handles service failures gracefully
5. **Feign Client** = Simplifies inter-service communication

This architecture follows **microservices best practices**:
- ✅ Single Responsibility
- ✅ Loose Coupling
- ✅ High Cohesion
- ✅ Fault Tolerance
- ✅ Scalability
