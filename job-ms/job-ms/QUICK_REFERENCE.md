# Job Microservice - Quick Reference Card

## 🚀 Quick Commands

### Start Services

```bash
# Docker (Recommended)
docker-compose up -d

# Local
mvn spring-boot:run
```

### Stop Services

```bash
# Docker
docker-compose down

# Local
Ctrl+C
```

### Check Status

```bash
# Health
curl http://localhost:8082/actuator/health

# Eureka
http://localhost:8761

# Logs
docker-compose logs -f job-service
```

---

## 🔐 JWT Authentication

### Login
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Use Token
```bash
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📨 Kafka Commands

### Start Consumer
```bash
docker exec -it job-kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic job-events-topic \
  --from-beginning
```

### List Topics
```bash
docker exec -it job-kafka kafka-topics \
  --list --bootstrap-server localhost:9092
```

---

## 💼 Job Operations

### Create Job
```bash
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Java Developer",
    "description":"Spring Boot expert",
    "minSalary":"12 LPA",
    "maxSalary":"18 LPA",
    "location":"Bangalore",
    "experience":3,
    "workMode":"HYBRID",
    "jobType":"FULL_TIME",
    "status":"ACTIVE"
  }'
```

### Get All Jobs
```bash
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer TOKEN"
```

### Search Jobs
```bash
curl "http://localhost:8082/api/jobs/search?keyword=java" \
  -H "Authorization: Bearer TOKEN"
```

### Update Job
```bash
curl -X PUT http://localhost:8082/api/admin/jobs/1 \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Senior Java Developer","minSalary":"15 LPA"}'
```

### Delete Job
```bash
curl -X DELETE http://localhost:8082/api/admin/jobs/1 \
  -H "Authorization: Bearer TOKEN"
```

---

## 🗄️ Database Commands

### Connect to MySQL
```bash
docker exec -it job-mysql mysql -u jobuser -pjobpass jobdb
```

### Common Queries
```sql
-- Show tables
SHOW TABLES;

-- View all jobs
SELECT * FROM job;

-- Count jobs
SELECT COUNT(*) FROM job;

-- Search jobs
SELECT * FROM job WHERE title LIKE '%Java%';
```

---

## 🐳 Docker Commands

### View Logs
```bash
docker-compose logs -f job-service
```

### Restart Service
```bash
docker-compose restart job-service
```

### Rebuild
```bash
docker-compose up -d --build job-service
```

### Clean Up
```bash
docker-compose down -v
```

---

## 📊 Service Ports

| Service | Port | URL |
|---------|------|-----|
| Job Service | 8082 | http://localhost:8082 |
| Company Service | 8081 | http://localhost:8081 |
| User Service | 5454 | http://localhost:5454 |
| MySQL | 3306 | localhost:3306 |
| Kafka | 9092 | localhost:9092 |
| Zookeeper | 2181 | localhost:2181 |
| Eureka | 8761 | http://localhost:8761 |

---

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `application.properties` | Local config |
| `application-docker.properties` | Docker config |
| `docker-compose.yml` | Docker services |
| `Dockerfile` | Docker image |
| `pom.xml` | Maven dependencies |

---

## 📝 Environment Variables

```bash
# Database
MYSQL_HOST=localhost
MYSQL_DB_NAME=jobdb
MYSQL_USER=root
MYSQL_PASSWORD=root

# Kafka
KAFKA_BOOTSTRAP_SERVERS=localhost:9092

# Services
COMPANY_SERVICE_URL=http://localhost:8081
USER_SERVICE_URL=http://localhost:5454

# JWT
JWT_SECRET=mySecretKeyForUserServiceJwtAuthenticationToken123456789ABCDEFGH
JWT_EXPIRATION=86400000
```

---

## 🧪 Testing Checklist

- [ ] Service starts successfully
- [ ] Health check returns UP
- [ ] Can login and get JWT token
- [ ] Can create job with token
- [ ] Can search jobs
- [ ] Kafka events published
- [ ] Company details included in jobs
- [ ] Circuit breaker works

---

## 📚 Documentation

| File | Description |
|------|-------------|
| `FINAL_SETUP_SUMMARY.md` | Complete overview |
| `COMPLETE_TESTING_GUIDE.md` | Detailed testing |
| `DOCKER_SETUP.md` | Docker guide |
| `DEPENDENCY_EXPLANATION.md` | Service dependencies |
| `QUICK_START.md` | 5-minute setup |

---

## 🐛 Quick Troubleshooting

### Service won't start
```bash
docker-compose logs job-service
```

### Database connection failed
```bash
docker exec -it job-mysql mysql -u jobuser -pjobpass -e "SELECT 1"
```

### Kafka not working
```bash
docker-compose ps kafka
docker-compose logs kafka
```

### JWT token invalid
```bash
# Check token expiration (24 hours default)
# Login again to get new token
```

---

## 🎯 Common Workflows

### Complete Test Flow
```bash
# 1. Start services
docker-compose up -d

# 2. Login
TOKEN=$(curl -s -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  | jq -r '.token')

# 3. Create job
curl -X POST "http://localhost:8082/api/admin/jobs?companyId=1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Job","description":"Test","minSalary":"10 LPA","maxSalary":"15 LPA","location":"Bangalore","experience":2,"workMode":"REMOTE","jobType":"FULL_TIME","status":"ACTIVE"}'

# 4. Get jobs
curl http://localhost:8082/api/jobs/ \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📞 Need Help?

1. Check logs: `docker-compose logs -f`
2. Verify health: `curl http://localhost:8082/actuator/health`
3. Review documentation in project root
4. Check Postman collection for examples

---

**Keep this reference handy for quick access!** 📌
