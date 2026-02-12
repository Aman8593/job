# 🎉 Application Service - Complete Setup

## ✅ Current Status

- **Application Service**: ✅ **RUNNING on http://localhost:8123**
- **Database**: ✅ **MySQL (localhost:3306/jobportal)**
- **JWT Authentication**: ✅ **ENABLED**
- **Kafka Integration**: ✅ **CONFIGURED** (Waiting for Kafka broker)

---

## 🚀 What's Ready

### 1. **JWT Authentication**
- ✅ Demo users: `user1` (password123), `admin` (admin123)
- ✅ Token expiration: 24 hours
- ✅ All endpoints protected

### 2. **REST APIs**
- ✅ POST `/auth/login` - Get JWT token
- ✅ POST `/auth/validate` - Verify token
- ✅ POST `/applications` - Create application (sends Kafka event)
- ✅ GET `/applications/{id}` - Get application
- ✅ GET `/applications/user/{userId}` - List by user
- ✅ GET `/applications/job/{jobId}` - List by job

### 3. **Database**
- ✅ MySQL connection active
- ✅ Auto schema creation enabled
- ✅ Hibernate ORM configured

---

## 📋 Setup Kafka & Zookeeper

### Option 1: Using Docker (Easiest)

```bash
# Install Docker Desktop: https://www.docker.com/products/docker-desktop

# Start services
cd "c:\Users\Ekansh.Mahajan\Desktop\application-service\application-service"
docker-compose up -d

# Verify
docker-compose ps
```

### Option 2: Manual Setup on Windows

```powershell
# Run the setup script
cd "c:\Users\Ekansh.Mahajan\Desktop\application-service"
.\kafka-setup.ps1
```

**Steps:**
1. Download Kafka from https://kafka.apache.org/downloads
2. Extract to `C:\kafka`
3. Run the script and select options

---

## 🧪 Testing with Postman

### 1. **Login (Get Token)**
```
POST http://localhost:8123/auth/login?username=user1
Headers: Content-Type: application/json
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "username": "user1",
  "message": "Login successful"
}
```

### 2. **Create Application (Will trigger Kafka event)**
```
POST http://localhost:8123/applications
Headers:
  Authorization: Bearer {YOUR_TOKEN}
  Content-Type: application/json

Body:
{
  "jobId": 1,
  "applicantId": 101,
  "resume": "https://example.com/resume.pdf",
  "coverLetter": "Interested in this role"
}
```

### 3. **Verify Kafka Event**

If Kafka is running:
```bash
# Using Docker
docker-compose exec kafka kafka-console-consumer --bootstrap-server localhost:9092 --topic application-events --from-beginning

# Or manual
C:\kafka\bin\windows\kafka-console-consumer.bat --bootstrap-server localhost:9092 --topic application-events --from-beginning
```

---

## 📊 Architecture

```
┌─────────────────────────────────────────────┐
│  Application Service                        │
│  - Port: 8123                               │
│  - JWT Auth: ✅                             │
│  - MySQL: ✅                                │
│  - Kafka Producer: ✅ (Waiting for broker) │
│  - REST APIs: ✅                            │
└─────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────┐
│  Infrastructure Services                    │
│  ├─ MySQL: localhost:3306                  │
│  ├─ Zookeeper: localhost:2181 (optional)   │
│  └─ Kafka: localhost:9092 (optional)       │
└─────────────────────────────────────────────┘
```

---

## 🎯 Event Flow

When you create an application:
```
User Request
    ↓
POST /applications (with JWT token)
    ↓
Spring Security validates JWT ✅
    ↓
ApplicationController processes request
    ↓
ApplicationService saves to MySQL ✅
    ↓
ApplicationEventProducer sends to Kafka ✅
    ↓
Kafka broker receives event (if running)
    ↓
Consumer applications receive event
```

---

## 🔍 Logs

**Application Events** appear in the service console:
```
📤 [Kafka Event] Application Created - Topic: application-events | Event Key: application-created-1 | App ID: 1
   Applicant ID: 101 | Job ID: 1 | Status: Applied
```

---

## ⚠️ Important Notes

1. **MySQL must be running** at `localhost:3306` with credentials:
   - Username: `root`
   - Password: `root`
   - Database: `jobportal`

2. **Application service** is currently running in the background terminal

3. **Kafka/Zookeeper** are optional for basic functionality but recommended for event processing

4. **JWT tokens** expire after 24 hours

---

## 📚 Documentation Files

- `KAFKA_SETUP.md` - Detailed Kafka setup guide
- `QUICKSTART.md` - Quick start guide
- `KAFKA_JWT_SETUP.md` - Complete JWT + Kafka setup
- `kafka-setup.ps1` - Interactive Kafka setup script

---

## ✨ Next Steps

1. **Test JWT Authentication** - Use Postman
2. **Create Applications** - Verify MySQL storage
3. **Setup Kafka** - Use Option 1 or Option 2
4. **Monitor Events** - Listen on Kafka topic
5. **Scale** - Deploy to production with proper configs

---

**Status**: ✅ **READY FOR TESTING**
**Service URL**: http://localhost:8123
**Maintenance Window**: None required
