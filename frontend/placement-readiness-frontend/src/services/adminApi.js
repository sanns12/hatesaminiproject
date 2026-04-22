import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Student API
export const analyzeResume = async (file, text = '', studentEmail = '') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('text', text);
  if (studentEmail) {
    formData.append('student_email', studentEmail);
  }

  try {
    const response = await api.post('/readiness/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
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

// Admin API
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

export const createStudent = async (name, email, skills, readiness_score, level) => {
  const response = await adminApi.post('/admin/students', null, {
    params: { name, email, skills, readiness_score, level }
  });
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

export const generateDemoData = async () => {
  const response = await adminApi.post('/admin/demo/generate');
  return response.data;
};

export default api;