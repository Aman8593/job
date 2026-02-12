# Job Microservice - Docker Setup Guide

## 🐳 Docker Configuration Complete

This guide covers running the Job Microservice with Docker, including all dependencies (MySQL, Kafka, Eureka).

---

## 📋 Prerequisites

### Required Software:
- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Docker Compose v2.0+
- 8GB RAM minimum
- 20GB free disk space

### Verify Installation:
```bash
docker --version
docker-compose --version
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                        │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  MySQL   │  │  Kafka   │  │  Eureka  │             │
│  │  :3306   │  │  :9092   │  │  :8761   │             │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘             │
│       │             │              │                    │
│       └─────────────┴──────────────┘                    │
│                     │                                   │
│              ┌──────▼──────┐                           │
│              │ Job Service │                           │
│              │   :8082     │                           │
│              └─────────────┘                           │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Option 1: Run Everything with Docker Compose (Recommended)

```bash
# Navigate to job-ms directory
cd job-ms/job-ms

# Build and start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f job-service
```

### Option 2: Build and Run Manually

```bash
# Build the application
mvn clean package -DskipTests

# Build Docker image
docker build -t job-service:latest .

# Run with Docker
docker run -d \
  --name job-service \
  -p 8082:8082 \
  -e MYSQL_HOST=host.docker.internal \
  -e KAFKA_BOOTSTRAP_SERVERS=host.docker.internal:9092 \
  job-service:latest
```

---

## 📦 Docker Compose Services

### Services Included:

| Service | Port | Purpose |
|---------|------|---------|
| **mysql** | 3306 | Database for job data |
| **zookeeper** | 2181 | Kafka coordination |
| **kafka** | 9092 | Event streaming |
| **eureka-server** | 8761 | Service discovery |
| **job-service** | 8082 | Job microservice |

### Service Dependencies:
```
job-service depends on:
  ├── mysql (healthy)
  ├── kafka (healthy)
  └── eureka-server (healthy)

kafka depends on:
  └── zookeeper (healthy)
```

---

## 🔧 Configuration

### Environment Variables

Edit `docker-compose.yml` to customize:

```yaml
environment:
  # Database
  MYSQL_HOST: mysql
  MYSQL_DB_NAME: jobdb
  MYSQL_USER: jobuser
  MYSQL_PASSWORD: jobpass
  
  # Kafka
  KAFKA_BOOTSTRAP_SERVERS: kafka:29092
  
  # Service URLs (when running other services)
  COMPANY_SERVICE_URL: http://company-service:8081
  USER_SERVICE_URL: http://user-service:5454
  
  # JWT
  JWT_SECRET: your-secret-key
  JWT_EXPIRATION: 86400000
```

---

## 🎯 Step-by-Step Setup

### Step 1: Start Infrastructure Services

```bash
# Start MySQL, Kafka, Zookeeper, Eureka
docker-compose up -d mysql zookeeper kafka eureka-server

# Wait for services to be healthy (30-60 seconds)
docker-compose ps
```

### Step 2: Build Job Service

```bash
# Build the application
mvn clean package -DskipTests

# Or build with Docker (multi-stage build)
docker-compose build job-service
```

### Step 3: Start Job Service

```bash
# Start job service
docker-compose up -d job-service

# Check logs
docker-compose logs -f job-service
```

### Step 4: Verify Services

```bash
# Check all services are running
docker-compose ps

# Expected output:
# NAME              STATUS    PORTS
# job-mysql         Up        0.0.0.0:3306->3306/tcp
# job-kafka         Up        0.0.0.0:9092->9092/tcp
# job-zookeeper     Up        0.0.0.0:2181->2181/tcp
# job-eureka        Up        0.0.0.0:8761->8761/tcp
# job-service       Up        0.0.0.0:8082->8082/tcp
```

---

## 🧪 Testing

### 1. Health Check

```bash
# Using curl
curl http://localhost:8082/actuator/health

# Using browser
http://localhost:8082/actuator/health
```

Expected response:
```json
{
  "status": "UP",
  "components": {
    "db": {"status": "UP"},
    "diskSpace": {"status": "UP"},
    "ping": {"status": "UP"}
  }
}
```

### 2. Eureka Dashboard

```bash
# Open in browser
http://localhost:8761
```

You should see `JOB-SERVICE` registered.

### 3. Test API Endpoints

```bash
# Get all jobs
curl http://localhost:8082/api/jobs/

# Create a job (without auth for testing)
curl -X POST http://localhost:8082/api/admin/jobs?companyId=1 \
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
```

### 4. Check Database

```bash
# Connect to MySQL container
docker exec -it job-mysql mysql -u jobuser -pjobpass jobdb

# Run queries
mysql> SHOW TABLES;
mysql> SELECT * FROM job;
mysql> exit
```

### 5. Check Kafka Topics

```bash
# List Kafka topics
docker exec -it job-kafka kafka-topics --list --bootstrap-server localhost:9092

# Consume messages from job-events-topic
docker exec -it job-kafka kafka-console-consumer \
  --bootstrap-server localhost:9092 \
  --topic job-events-topic \
  --from-beginning
```

---

## 📊 Monitoring

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f job-service

# Last 100 lines
docker-compose logs --tail=100 job-service
```

### Service Status

```bash
# Check status
docker-compose ps

# Check resource usage
docker stats

# Check health
docker inspect job-service | grep -A 10 Health
```

---

## 🔄 Common Operations

### Restart Services

```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart job-service
```

### Stop Services

```bash
# Stop all
docker-compose stop

# Stop specific service
docker-compose stop job-service
```

### Remove Services

```bash
# Stop and remove containers
docker-compose down

# Remove containers and volumes (deletes data!)
docker-compose down -v

# Remove containers, volumes, and images
docker-compose down -v --rmi all
```

### Rebuild After Code Changes

```bash
# Rebuild and restart
docker-compose up -d --build job-service

# Or manually
mvn clean package -DskipTests
docker-compose build job-service
docker-compose up -d job-service
```

---

## 🐛 Troubleshooting

### Issue 1: Service Won't Start

```bash
# Check logs
docker-compose logs job-service

# Check if port is in use
netstat -ano | findstr :8082

# Remove and recreate
docker-compose down
docker-compose up -d
```

### Issue 2: Database Connection Failed

```bash
# Check MySQL is running
docker-compose ps mysql

# Check MySQL logs
docker-compose logs mysql

# Verify connection
docker exec -it job-mysql mysql -u jobuser -pjobpass -e "SELECT 1"
```

### Issue 3: Kafka Connection Failed

```bash
# Check Kafka is running
docker-compose ps kafka

# Check Kafka logs
docker-compose logs kafka

# Verify Kafka topics
docker exec -it job-kafka kafka-topics --list --bootstrap-server localhost:9092
```

### Issue 4: Out of Memory

```bash
# Increase Docker memory in Docker Desktop settings
# Recommended: 8GB RAM

# Or reduce services
docker-compose up -d mysql job-service
# (Skip Kafka and Eureka for testing)
```

### Issue 5: Build Fails

```bash
# Clean Maven cache
mvn clean

# Build without tests
mvn package -DskipTests

# Check Java version
java -version  # Should be 17
```

---

## 🔐 Security Notes

### Production Recommendations:

1. **Change Default Passwords**
```yaml
environment:
  MYSQL_ROOT_PASSWORD: <strong-password>
  MYSQL_PASSWORD: <strong-password>
  JWT_SECRET: <long-random-string>
```

2. **Use Docker Secrets**
```yaml
secrets:
  mysql_password:
    file: ./secrets/mysql_password.txt
```

3. **Enable HTTPS**
```yaml
environment:
  SERVER_SSL_ENABLED: true
  SERVER_SSL_KEY_STORE: /app/keystore.p12
```

4. **Limit Exposed Ports**
```yaml
# Don't expose MySQL to host in production
# ports:
#   - "3306:3306"  # Remove this
```

---

## 📝 Integration with Other Services

### Adding Company Service

```yaml
# Add to docker-compose.yml
company-service:
  image: company-service:latest
  container_name: company-service
  ports:
    - "8081:8081"
  environment:
    MYSQL_HOST: mysql
    EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka/
  networks:
    - job-network
  depends_on:
    - mysql
    - eureka-server
```

### Adding User Service

```yaml
# Add to docker-compose.yml
user-service:
  image: user-service:latest
  container_name: user-service
  ports:
    - "5454:5454"
  environment:
    MYSQL_HOST: mysql
    EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka/
  networks:
    - job-network
  depends_on:
    - mysql
    - eureka-server
```

---

## 🎯 Testing with Postman

### Update Postman Environment

```json
{
  "base_url": "http://localhost:8082",
  "mysql_host": "localhost",
  "kafka_host": "localhost:9092",
  "eureka_url": "http://localhost:8761"
}
```

### Test Flow:

1. **Health Check** → `GET http://localhost:8082/actuator/health`
2. **Create Job** → `POST http://localhost:8082/api/admin/jobs?companyId=1`
3. **Get Jobs** → `GET http://localhost:8082/api/jobs/`
4. **Check Database** → Connect to MySQL and verify
5. **Check Kafka** → Verify events in Kafka topic

---

## 📚 Additional Resources

### Useful Commands:

```bash
# Enter container shell
docker exec -it job-service sh

# Copy files from container
docker cp job-service:/app/logs ./logs

# View container details
docker inspect job-service

# Clean up everything
docker system prune -a --volumes
```

### Docker Compose Commands:

```bash
# Start in foreground (see logs)
docker-compose up

# Start in background
docker-compose up -d

# Scale service
docker-compose up -d --scale job-service=3

# Pull latest images
docker-compose pull

# Validate compose file
docker-compose config
```

---

## ✅ Success Checklist

- [ ] Docker and Docker Compose installed
- [ ] All services start successfully
- [ ] Health check returns UP
- [ ] Job service registered in Eureka
- [ ] Can create and retrieve jobs
- [ ] Database contains job records
- [ ] Kafka receives job events
- [ ] Postman tests pass

---

## 🎉 Next Steps

1. ✅ Docker setup complete
2. ✅ All services running
3. 🔄 Add Company Service container
4. 🔄 Add User Service container
5. 🔄 Enable JWT authentication
6. 🔄 Deploy to cloud (AWS/Azure/GCP)

---

**Your Job Microservice is now fully Dockerized and ready for testing!** 🚀
