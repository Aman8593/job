// API Configuration with fallback to seed data
export const API_CONFIG = {
  USER_SERVICE: 'http://localhost:5454',
  JOB_SERVICE: 'http://localhost:8082',
  COMPANY_SERVICE: 'http://localhost:8081',
  APPLICATION_SERVICE: 'http://localhost:8123',
  ADMIN_SERVICE: 'http://localhost:8085',
  NOTIFICATION_SERVICE: 'http://localhost:8086',
  PROFILE_SERVICE: 'http://localhost:8087',
  RESUME_SERVICE: 'http://localhost:8088',
};

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    VALIDATE: '/api/auth/validate',
  },
  
  // User endpoints
  USER: {
    PROFILE: '/api/users/profile',
    UPDATE: '/api/users/profile',
    ALL: '/api/users',
  },
  
  // Job endpoints
  JOB: {
    ALL: '/api/jobs/',
    BY_ID: '/api/jobs',
    SEARCH: '/api/jobs/search',
    BY_COMPANY: '/api/jobs/companies',
    CREATE: '/api/admin/jobs',
    UPDATE: '/api/admin/jobs',
    DELETE: '/api/admin/jobs',
    UPDATE_STATUS: '/api/admin/jobs',
  },
  
  // Company endpoints
  COMPANY: {
    ALL: '/api/companies',
    BY_ID: '/api/companies',
    CREATE: '/api/companies',
    UPDATE: '/api/companies',
    DELETE: '/api/companies',
  },
  
  // Application endpoints
  APPLICATION: {
    CREATE: '/applications',
    BY_ID: '/applications',
    BY_USER: '/applications/user',
    BY_JOB: '/applications/job',
    UPDATE_STATUS: '/api/admin/applications',
  },
  
  // Admin endpoints
  ADMIN: {
    DASHBOARD: '/api/admin/dashboard/stats',
    USERS: '/api/admin/users',
    JOBS: '/api/admin/jobs',
    APPLICATIONS: '/api/admin/applications',
    REPORTS: {
      JOBS: '/api/admin/reports/jobs',
      APPLICATIONS: '/api/admin/reports/applications',
      USERS: '/api/admin/reports/users',
    },
  },
  
  // Notification endpoints
  NOTIFICATION: {
    ALL: '/api/notifications',
    UNREAD: '/api/notifications/unread',
    MARK_READ: '/api/notifications',
  },
  
  // Profile endpoints
  PROFILE: {
    GET: '/api/profile',
    UPDATE: '/api/profile',
    SKILLS: '/api/profile/skills',
    EXPERIENCE: '/api/profile/experience',
    EDUCATION: '/api/profile/education',
  },
  
  // Resume endpoints
  RESUME: {
    UPLOAD: '/api/resume/upload',
    GET: '/api/resume',
    DELETE: '/api/resume',
  },
};
