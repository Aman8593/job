-- ============================================
-- Job Microservice Database Setup Script
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS jobdb;

-- Use the database
USE jobdb;

-- Show current database
SELECT DATABASE() AS 'Current Database';

-- Note: Tables will be auto-created by Hibernate when you start the application
-- The following is just for reference of what will be created

-- Expected table structure (created automatically by JPA):
/*
CREATE TABLE job (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    min_salary VARCHAR(100),
    max_salary VARCHAR(100),
    location VARCHAR(255),
    experience INT,
    work_mode VARCHAR(50),
    job_type VARCHAR(50),
    status VARCHAR(50),
    company_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
*/

-- ============================================
-- Sample Test Data (Optional)
-- ============================================
-- Uncomment and run after starting the application

/*
-- Insert sample jobs
INSERT INTO job (title, description, min_salary, max_salary, location, experience, work_mode, job_type, status, company_id) 
VALUES 
('Senior Java Developer', 'Looking for experienced Java developer with Spring Boot expertise', '15 LPA', '25 LPA', 'Bangalore', 5, 'HYBRID', 'FULL_TIME', 'ACTIVE', 1),
('Frontend Developer', 'React.js developer needed for exciting projects', '10 LPA', '18 LPA', 'Mumbai', 3, 'REMOTE', 'FULL_TIME', 'ACTIVE', 1),
('DevOps Engineer', 'AWS and Kubernetes experience required', '18 LPA', '30 LPA', 'Pune', 4, 'ONSITE', 'FULL_TIME', 'ACTIVE', 1),
('Software Development Intern', '6-month internship for final year students', '20000/month', '30000/month', 'Bangalore', 0, 'HYBRID', 'INTERNSHIP', 'ACTIVE', 1),
('Data Scientist', 'ML and AI expertise required', '20 LPA', '35 LPA', 'Hyderabad', 3, 'REMOTE', 'FULL_TIME', 'ACTIVE', 1);

-- Verify data
SELECT * FROM job;
*/

-- ============================================
-- Useful Queries for Testing
-- ============================================

-- Check if tables exist
SHOW TABLES;

-- View table structure
-- DESC job;

-- Count jobs
-- SELECT COUNT(*) AS total_jobs FROM job;

-- View all active jobs
-- SELECT id, title, location, job_type, work_mode, status FROM job WHERE status = 'ACTIVE';

-- Search jobs by keyword
-- SELECT * FROM job WHERE title LIKE '%Java%' OR description LIKE '%Java%';

-- Jobs by location
-- SELECT * FROM job WHERE location = 'Bangalore';

-- Jobs by experience level
-- SELECT * FROM job WHERE experience <= 3;

-- ============================================
-- Cleanup Queries (Use with caution!)
-- ============================================

-- Delete all jobs
-- DELETE FROM job;

-- Reset auto-increment
-- ALTER TABLE job AUTO_INCREMENT = 1;

-- Drop table (will be recreated on next app start)
-- DROP TABLE IF EXISTS job;

-- Drop database (complete cleanup)
-- DROP DATABASE IF EXISTS jobdb;

-- ============================================
-- Database User Management (Optional)
-- ============================================

-- Create dedicated user for job service
-- CREATE USER IF NOT EXISTS 'jobservice'@'localhost' IDENTIFIED BY 'jobservice123';

-- Grant privileges
-- GRANT ALL PRIVILEGES ON jobdb.* TO 'jobservice'@'localhost';

-- Apply changes
-- FLUSH PRIVILEGES;

-- Verify user
-- SELECT User, Host FROM mysql.user WHERE User = 'jobservice';

-- ============================================
-- Backup and Restore
-- ============================================

-- Backup database (run from command line)
-- mysqldump -u root -p jobdb > jobdb_backup.sql

-- Restore database (run from command line)
-- mysql -u root -p jobdb < jobdb_backup.sql

-- ============================================
-- Performance Indexes (Optional)
-- ============================================

-- Add indexes after table is created for better performance
/*
CREATE INDEX idx_job_status ON job(status);
CREATE INDEX idx_job_company ON job(company_id);
CREATE INDEX idx_job_location ON job(location);
CREATE INDEX idx_job_type ON job(job_type);
CREATE INDEX idx_job_title ON job(title);
*/

-- ============================================
-- Monitoring Queries
-- ============================================

-- Check database size
-- SELECT 
--     table_schema AS 'Database',
--     ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)'
-- FROM information_schema.tables
-- WHERE table_schema = 'jobdb'
-- GROUP BY table_schema;

-- Check table size
-- SELECT 
--     table_name AS 'Table',
--     ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
-- FROM information_schema.tables
-- WHERE table_schema = 'jobdb'
-- ORDER BY (data_length + index_length) DESC;

-- ============================================
-- Setup Complete!
-- ============================================
-- Next steps:
-- 1. Start the Job Microservice application
-- 2. Tables will be created automatically
-- 3. Test with Postman or curl
-- 4. Check this database for created records
-- ============================================

SELECT 'Database setup complete! Start the application to create tables.' AS Status;
