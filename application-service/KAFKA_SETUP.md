# 🚀 Kafka & Zookeeper Setup Guide

## Option 1: Using Docker Desktop (Recommended)

### Prerequisites
- Install [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop)
- Ensure WSL2 backend is enabled

### Start Kafka & Zookeeper with Docker

```bash
cd "c:\Users\Ekansh.Mahajan\Desktop\application-service\application-service"
docker-compose up -d
```

Verify services are running:
```bash
docker-compose ps
```

---

## Option 2: Manual Kafka Installation on Windows

### Step 1: Download Kafka
1. Download from: https://kafka.apache.org/downloads
2. Extract to: `C:\kafka` (or your preferred location)
3. Go to: `C:\kafka\bin\windows`

### Step 2: Start Zookeeper
Open PowerShell and run:
```powershell
cd "C:\kafka\bin\windows"
.\zookeeper-server-start.bat ..\..\config\zookeeper.properties
```

Keep this terminal open (Zookeeper should be running)

### Step 3: Start Kafka Broker
Open a NEW PowerShell terminal and run:
```powershell
cd "C:\kafka\bin\windows"
.\kafka-server-start.bat ..\..\config\server.properties
```

Keep this terminal open (Kafka should be running on port 9092)

### Step 4: Create Topic
Open another PowerShell terminal:
```powershell
cd "C:\kafka\bin\windows"
.\kafka-topics.bat --create --topic application-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
```

### Step 5: Verify Topic was created
```powershell
.\kafka-topics.bat --list --bootstrap-server localhost:9092
```

---

## Step 3: Start the Application Service

The application service is already running on `http://localhost:8123`

Test with Kafka running:
```bash
# Login
curl -X POST "http://localhost:8123/auth/login?username=user1"

# Create an application (this will send event to Kafka)
curl -X POST "http://localhost:8123/applications" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"jobId":1,"applicantId":101,"resume":"url","coverLetter":"text"}'
```

---

## Monitoring Kafka Messages

### Option 1: Using Docker (If Docker is running)
```bash
docker-compose exec kafka kafka-console-consumer --bootstrap-server localhost:9092 --topic application-events --from-beginning
```

### Option 2: Manual Kafka Installation
```powershell
cd "C:\kafka\bin\windows"
.\kafka-console-consumer.bat --bootstrap-server localhost:9092 --topic application-events --from-beginning
```

---

## Troubleshooting

### Application can't connect to Kafka
- Ensure Zookeeper is running first
- Ensure Kafka is running on `localhost:9092`
- Check firewall settings

### Topic not created
- Make sure Zookeeper and Kafka are both running
- Try creating the topic again

### Messages not appearing in consumer
- Verify the topic was created: `kafka-topics.bat --list --bootstrap-server localhost:9092`
- Send a new event through the API
- Check application logs for errors

---

## Service Architecture

```
┌─────────────────────────────────────────────┐
│  Application Service (Port 8123)            │
│  ✅ JWT Authentication                      │
│  ✅ MySQL Database (localhost:3306)         │
│  ✅ Kafka Producer (localhost:9092)         │
└─────────────────────────────────────────────┘
                    ↓
         ┌──────────────────┐
         │  Zookeeper       │
         │  (Port 2181)     │
         └──────────────────┘
                    ↓
         ┌──────────────────┐
         │  Kafka Broker    │
         │  (Port 9092)     │
         │  Topic: app-*    │
         └──────────────────┘
```

