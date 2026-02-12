# Kafka & Zookeeper Startup Script for Windows
# This script helps setup Kafka locally on Windows

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Kafka & Zookeeper Setup for Windows" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Kafka is installed
$kafkaPath = "C:\kafka"
if (Test-Path $kafkaPath) {
    Write-Host "✅ Kafka found at $kafkaPath" -ForegroundColor Green
} else {
    Write-Host "❌ Kafka not found at $kafkaPath" -ForegroundColor Red
    Write-Host ""
    Write-Host "To setup Kafka:" -ForegroundColor Yellow
    Write-Host "1. Download: https://kafka.apache.org/downloads" -ForegroundColor Yellow
    Write-Host "2. Extract to: C:\kafka" -ForegroundColor Yellow
    Write-Host "3. Run this script again" -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Select an option:" -ForegroundColor Cyan
Write-Host "1. Start Zookeeper" -ForegroundColor Green
Write-Host "2. Start Kafka Broker" -ForegroundColor Green
Write-Host "3. Create 'application-events' Topic" -ForegroundColor Green
Write-Host "4. List all Topics" -ForegroundColor Green
Write-Host "5. Start Consumer (Listen to messages)" -ForegroundColor Green
Write-Host "6. Check Kafka Status" -ForegroundColor Green
Write-Host ""

$choice = Read-Host "Enter your choice (1-6)"

$kafkaBin = "$kafkaPath\bin\windows"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "🚀 Starting Zookeeper..." -ForegroundColor Cyan
        Write-Host "Keep this window open for Zookeeper to run" -ForegroundColor Yellow
        Write-Host ""
        & "$kafkaBin\zookeeper-server-start.bat" "$kafkaPath\config\zookeeper.properties"
    }
    "2" {
        Write-Host ""
        Write-Host "🚀 Starting Kafka Broker..." -ForegroundColor Cyan
        Write-Host "Make sure Zookeeper is running in another terminal!" -ForegroundColor Yellow
        Write-Host "Keep this window open for Kafka to run" -ForegroundColor Yellow
        Write-Host ""
        & "$kafkaBin\kafka-server-start.bat" "$kafkaPath\config\server.properties"
    }
    "3" {
        Write-Host ""
        Write-Host "📝 Creating 'application-events' Topic..." -ForegroundColor Cyan
        & "$kafkaBin\kafka-topics.bat" --create --topic application-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
        Write-Host ""
        Write-Host "✅ Topic created (or already exists)" -ForegroundColor Green
    }
    "4" {
        Write-Host ""
        Write-Host "📋 Available Topics:" -ForegroundColor Cyan
        & "$kafkaBin\kafka-topics.bat" --list --bootstrap-server localhost:9092
    }
    "5" {
        Write-Host ""
        Write-Host "👂 Listening to 'application-events' topic..." -ForegroundColor Cyan
        Write-Host "Messages will appear here. Press Ctrl+C to stop" -ForegroundColor Yellow
        Write-Host ""
        & "$kafkaBin\kafka-console-consumer.bat" --bootstrap-server localhost:9092 --topic application-events --from-beginning
    }
    "6" {
        Write-Host ""
        Write-Host "🔍 Checking Kafka Status..." -ForegroundColor Cyan
        Write-Host ""
        
        $zkCheck = Test-NetConnection -ComputerName localhost -Port 2181 -WarningAction SilentlyContinue
        $kafkaCheck = Test-NetConnection -ComputerName localhost -Port 9092 -WarningAction SilentlyContinue
        
        if ($zkCheck.TcpTestSucceeded) {
            Write-Host "✅ Zookeeper is running (Port 2181)" -ForegroundColor Green
        } else {
            Write-Host "❌ Zookeeper is NOT running (Port 2181)" -ForegroundColor Red
        }
        
        if ($kafkaCheck.TcpTestSucceeded) {
            Write-Host "✅ Kafka Broker is running (Port 9092)" -ForegroundColor Green
        } else {
            Write-Host "❌ Kafka Broker is NOT running (Port 9092)" -ForegroundColor Red
        }
        
        Write-Host ""
    }
    default {
        Write-Host "Invalid choice" -ForegroundColor Red
    }
}
