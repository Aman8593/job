import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { seedData } from '../data/seedData';

// Create axios instance
const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Helper function to make API calls with fallback to seed data
const apiCallWithFallback = async (apiCall, fallbackData) => {
  try {
    const response = await apiCall();
    return { data: response.data, source: 'api' };
  } catch (error) {
    console.warn('API call failed, using seed data:', error.message);
    return { data: fallbackData, source: 'seed' };
  }
};

// API Service
export const apiService = {
  // Auth Services
  auth: {
    login: async (credentials) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.JOB_SERVICE}/api/auth/login`, credentials),
        seedData.users.find(u => u.email === credentials.email)
      );
    },
    
    register: async (userData) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.JOB_SERVICE}/api/auth/register`, userData),
        { ...userData, id: Date.now(), token: 'seed-token-' + Date.now() }
      );
    },
    
    validate: async () => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.JOB_SERVICE}/api/auth/validate`),
        { valid: true }
      );
    },
  },

  // Job Services
  jobs: {
    getAll: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.JOB_SERVICE}/api/jobs/`),
        seedData.jobs
      );
    },
    
    getById: async (id) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.JOB_SERVICE}/api/jobs/${id}`),
        seedData.jobs.find(j => j.id === parseInt(id))
      );
    },
    
    search: async (keyword) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.JOB_SERVICE}/api/jobs/search?keyword=${keyword}`),
        seedData.jobs.filter(j => 
          j.title.toLowerCase().includes(keyword.toLowerCase()) ||
          j.description.toLowerCase().includes(keyword.toLowerCase()) ||
          j.keySkills?.toLowerCase().includes(keyword.toLowerCase())
        )
      );
    },
    
    getByCompany: async (companyId, filters = {}) => {
      const params = new URLSearchParams(filters).toString();
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.JOB_SERVICE}/api/jobs/companies/${companyId}?${params}`),
        seedData.jobs.filter(j => j.companyId === parseInt(companyId))
      );
    },
    
    create: async (jobData, companyId) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.JOB_SERVICE}/api/admin/jobs?companyId=${companyId}`, jobData),
        { ...jobData, id: Date.now(), companyId, createdAt: new Date().toISOString() }
      );
    },
    
    update: async (id, jobData) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.JOB_SERVICE}/api/admin/jobs/${id}`, jobData),
        { ...jobData, id, updatedAt: new Date().toISOString() }
      );
    },
    
    updateStatus: async (id, status) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.JOB_SERVICE}/api/admin/jobs/${id}/status?status=${status}`),
        { id, status, updatedAt: new Date().toISOString() }
      );
    },
    
    delete: async (id) => {
      return apiCallWithFallback(
        () => apiClient.delete(`${API_CONFIG.JOB_SERVICE}/api/admin/jobs/${id}`),
        { success: true, id }
      );
    },
  },

  // Company Services
  companies: {
    getAll: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.COMPANY_SERVICE}/api/companies`),
        seedData.companies
      );
    },
    
    getById: async (id) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.COMPANY_SERVICE}/api/companies/${id}`),
        seedData.companies.find(c => c.id === parseInt(id))
      );
    },
    
    create: async (companyData) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.COMPANY_SERVICE}/api/companies`, companyData),
        { ...companyData, id: Date.now(), createdAt: new Date().toISOString() }
      );
    },
    
    update: async (id, companyData) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.COMPANY_SERVICE}/api/companies/${id}`, companyData),
        { ...companyData, id, updatedAt: new Date().toISOString() }
      );
    },
    
    delete: async (id) => {
      return apiCallWithFallback(
        () => apiClient.delete(`${API_CONFIG.COMPANY_SERVICE}/api/companies/${id}`),
        { success: true, id }
      );
    },
  },

  // Application Services
  applications: {
    create: async (applicationData) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.APPLICATION_SERVICE}/applications`, applicationData),
        { ...applicationData, id: Date.now(), status: 'APPLIED', createdAt: new Date().toISOString() }
      );
    },
    
    getById: async (id) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.APPLICATION_SERVICE}/applications/${id}`),
        seedData.applications.find(a => a.id === parseInt(id))
      );
    },
    
    getByUser: async (userId) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.APPLICATION_SERVICE}/applications/user/${userId}`),
        seedData.applications.filter(a => a.applicantId === parseInt(userId))
      );
    },
    
    getByJob: async (jobId) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.APPLICATION_SERVICE}/applications/job/${jobId}`),
        seedData.applications.filter(a => a.jobId === parseInt(jobId))
      );
    },
    
    updateStatus: async (id, status) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.ADMIN_SERVICE}/api/admin/applications/${id}/status?status=${status}`),
        { id, status, updatedAt: new Date().toISOString() }
      );
    },
  },

  // Admin Services
  admin: {
    getDashboardStats: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/dashboard/stats`),
        seedData.dashboardStats
      );
    },
    
    getAllUsers: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/users`),
        seedData.users
      );
    },
    
    getUserById: async (id) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/users/${id}`),
        seedData.users.find(u => u.id === parseInt(id))
      );
    },
    
    updateUser: async (id, userData) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.ADMIN_SERVICE}/api/admin/users/${id}`, userData),
        { ...userData, id, updatedAt: new Date().toISOString() }
      );
    },
    
    deleteUser: async (id) => {
      return apiCallWithFallback(
        () => apiClient.delete(`${API_CONFIG.ADMIN_SERVICE}/api/admin/users/${id}`),
        { success: true, id }
      );
    },
    
    getReports: {
      jobs: async () => {
        return apiCallWithFallback(
          () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/reports/jobs`),
          seedData.reports.jobs
        );
      },
      applications: async () => {
        return apiCallWithFallback(
          () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/reports/applications`),
          seedData.reports.applications
        );
      },
      users: async () => {
        return apiCallWithFallback(
          () => apiClient.get(`${API_CONFIG.ADMIN_SERVICE}/api/admin/reports/users`),
          seedData.reports.users
        );
      },
    },
  },

  // User Services
  users: {
    getProfile: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.USER_SERVICE}/api/users/profile`),
        seedData.users[0]
      );
    },
    
    updateProfile: async (userData) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.USER_SERVICE}/api/users/profile`, userData),
        { ...userData, updatedAt: new Date().toISOString() }
      );
    },
  },

  // Notification Services
  notifications: {
    getAll: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.NOTIFICATION_SERVICE}/api/notifications`),
        seedData.notifications
      );
    },
    
    getUnread: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.NOTIFICATION_SERVICE}/api/notifications/unread`),
        seedData.notifications.filter(n => !n.read)
      );
    },
    
    markAsRead: async (id) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.NOTIFICATION_SERVICE}/api/notifications/${id}/read`),
        { id, read: true }
      );
    },
  },

  // Profile Services
  profile: {
    get: async () => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.PROFILE_SERVICE}/api/profile`),
        seedData.profiles[0]
      );
    },
    
    update: async (profileData) => {
      return apiCallWithFallback(
        () => apiClient.put(`${API_CONFIG.PROFILE_SERVICE}/api/profile`, profileData),
        { ...profileData, updatedAt: new Date().toISOString() }
      );
    },
    
    addSkill: async (skill) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.PROFILE_SERVICE}/api/profile/skills`, skill),
        { ...skill, id: Date.now() }
      );
    },
    
    addExperience: async (experience) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.PROFILE_SERVICE}/api/profile/experience`, experience),
        { ...experience, id: Date.now() }
      );
    },
    
    addEducation: async (education) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.PROFILE_SERVICE}/api/profile/education`, education),
        { ...education, id: Date.now() }
      );
    },
  },

  // Resume Services
  resume: {
    upload: async (formData) => {
      return apiCallWithFallback(
        () => apiClient.post(`${API_CONFIG.RESUME_SERVICE}/api/resume/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        }),
        { url: 'seed-resume-url', uploadedAt: new Date().toISOString() }
      );
    },
    
    get: async (userId) => {
      return apiCallWithFallback(
        () => apiClient.get(`${API_CONFIG.RESUME_SERVICE}/api/resume/${userId}`),
        seedData.resumes.find(r => r.userId === parseInt(userId))
      );
    },
    
    delete: async (id) => {
      return apiCallWithFallback(
        () => apiClient.delete(`${API_CONFIG.RESUME_SERVICE}/api/resume/${id}`),
        { success: true, id }
      );
    },
  },
};

export default apiService;
