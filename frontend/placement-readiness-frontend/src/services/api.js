import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

// Create axios instance for student API
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Student API - Resume Analysis
export const analyzeResume = async (file, text = '', studentEmail = '', department = '') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('text', text);
  if (studentEmail) {
    formData.append('student_email', studentEmail);
  }
  if (department) {
    formData.append('department', department);
  }

  try {
    const response = await api.post('/readiness/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.detail || 'Server error occurred');
    } else if (error.request) {
      throw new Error('No response from server. Please check if the backend is running.');
    } else {
      throw new Error('Error setting up request: ' + error.message);
    }
  }
};

// Admin API - using a separate axios instance
const adminApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export const adminLogin = async (email, password) => {
  try {
    const response = await adminApi.post('/admin/login', null, {
      params: { email, password }
    });
    if (response.data.success) {
      localStorage.setItem('admin_token', response.data.token);
      localStorage.setItem('admin_info', JSON.stringify(response.data.admin));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || { detail: 'Login failed' };
  }
};

export const adminLogout = () => {
  localStorage.removeItem('admin_token');
  localStorage.removeItem('admin_info');
};

export const getDashboardStats = async () => {
  const response = await adminApi.get('/admin/dashboard/stats');
  return response.data;
};

export const getAllStudents = async (params = {}) => {
  const response = await adminApi.get('/admin/students', { params });
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await adminApi.get(`/admin/students/${id}`);
  return response.data;
};

export const createStudent = async (name, email, skills, readiness_score, level, department = 'Not Specified') => {
  const response = await adminApi.post('/admin/students', null, {
    params: { name, email, skills, readiness_score, level, department }
  });
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await adminApi.put(`/admin/students/${id}`, null, { params: studentData });
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await adminApi.delete(`/admin/students/${id}`);
  return response.data;
};

export const getSkillAnalytics = async () => {
  const response = await adminApi.get('/admin/analytics/skills');
  return response.data;
};

export const getPlacementStats = async () => {
  const response = await adminApi.get('/admin/analytics/placement');
  return response.data;
};

export const getStudentsBySkill = async (skillName) => {
  const response = await adminApi.get(`/admin/analytics/skills/${skillName}`);
  return response.data;
};

export const exportData = async (format = 'json') => {
  const response = await adminApi.get('/admin/analytics/export', {
    params: { format },
    responseType: 'blob'
  });
  return response.data;
};

export const generateDemoData = async () => {
  const response = await adminApi.post('/admin/demo/generate');
  return response.data;
};

// Default export for backward compatibility
export default api;