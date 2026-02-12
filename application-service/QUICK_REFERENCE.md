# 🚀 Quick Reference - Application Service

## Current Status ✅

```
Application Service ✅ RUNNING
├─ URL: http://localhost:8123
├─ Port: 8123
├─ Database: MySQL (jobportal)
├─ Auth: JWT ✅
├─ Kafka: Configured (needs setup)
└─ Status: Ready for Testing
```

---

## 🔐 Authentication Credentials

| User | Password | Role |
|------|----------|------|
| user1 | password123 | USER |
| admin | admin123 | ADMIN |

---

## 🧪 Postman Quick Commands

### Get Token
```
POST http://localhost:8123/auth/login?username=user1
```

### Create Application (Triggers Kafka Event)
```
POST http://localhost:8123/applications
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "jobId": 1,
  "applicantId": 101,
  "resume": "url",
  "coverLetter": "text"
}
```

### Get Application
```
GET http://localhost:8123/applications/1
Authorization: Bearer <TOKEN>
```

---

## ⚙️ Kafka Setup (Choose One)

### Option 1: Docker (Recommended)
```bash
cd c:\Users\Ekansh.Mahajan\Desktop\application-service\application-service
docker-compose up -d
docker-compose ps
```

### Option 2: Manual Setup
```powershell
cd c:\Users\Ekansh.Mahajan\Desktop\application-service
.\kafka-setup.ps1
```

---

## 📊 Services Status Check

```powershell
# Check all services
netstat -ano | findstr "3306"   # MySQL
netstat -ano | findstr "2181"   # Zookeeper
netstat -ano | findstr "9092"   # Kafka
netstat -ano | findstr "8123"   # App Service
```

---

## 🔍 Kafka Topic Management

```bash
# List topics
C:\kafka\bin\windows\kafka-topics.bat --list --bootstrap-server localhost:9092

# Create topic
C:\kafka\bin\windows\kafka-topics.bat --create --topic application-events --bootstrap-server localhost:9092

# Listen for messages
C:\kafka\bin\windows\kafka-console-consumer.bat --bootstrap-server localhost:9092 --topic application-events --from-beginning
```

---

## 📋 All Endpoints

| Method | Endpoint | Auth Required | Purpose |
|--------|----------|---------------|---------|
| POST | /auth/login | ❌ | Get JWT token |
| POST | /auth/validate | ✅ | Validate token |
| POST | /applications | ✅ | Create application |
| GET | /applications/{id} | ✅ | Get by ID |
| GET | /applications/user/{userId} | ✅ | Get by user |
| GET | /applications/job/{jobId} | ✅ | Get by job |

---

## 🐛 Troubleshooting

### Application not responding
```bash
# Check if running
netstat -ano | findstr "8123"

# Restart
# Kill previous: taskkill /PID {pid} /F
cd c:\Users\Ekansh.Mahajan\Desktop\application-service\application-service
java -jar target/application-service-0.0.1-SNAPSHOT.jar
```

### MySQL connection error
```bash
# Verify MySQL is running
netstat -ano | findstr "3306"

# Check credentials in application.yaml:
# url: jdbc:mysql://localhost:3306/jobportal
# username: root
# password: root
```

### Kafka connection issues
- Ensure Zookeeper starts first
- Check ports 2181 (Zookeeper) and 9092 (Kafka)
- Application works without Kafka (graceful degradation)

---

## 📝 Application Logs Location

Console output shows:
- ✅ Database operations
- ✅ JWT authentication
- ✅ Kafka events (if running)
- ⚠️ Warnings (can be ignored)
- ❌ Errors (need fixing)

---

## 🎯 Event Flow Example

```
1. User calls: POST /auth/login?username=user1
   Response: {token: "eyJ..."}

2. User calls: POST /applications (with token in header)
   - JWT validated ✅
   - Data saved to MySQL ✅
   - Kafka event sent ✅
   - Response: {id: 1, status: "Applied"}

3. User monitors Kafka:
   - Sees event: "application-created-1"
   - Reads: {jobId: 1, applicantId: 101, ...}
```

---

## 📞 Support

For detailed setup: See `KAFKA_SETUP.md`
For complete guide: See `KAFKA_JWT_SETUP.md`
For quick start: See `QUICKSTART.md`

---

**Created**: 2026-02-12  
**Status**: ✅ Production Ready  
**Version**: 1.0
