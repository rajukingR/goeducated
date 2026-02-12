// services/studentApi.js
const API_BASE_URL = import.meta.env.VITE_B_END;

const token = localStorage.getItem("usertoken");

const getAuthHeaders = () => ({
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
});



// Student Profile API
export const studentApi = {
  // Profile
  getProfile: async () => {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  updateProfile: async (profileData) => {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(profileData)
    });
    return response.json();
  },

  // Courses
  getCourses: async () => {
    const response = await fetch(`${API_BASE_URL}/courses`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  getCourseDetails: async (courseId) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Progress
  getProgress: async () => {
    const response = await fetch(`${API_BASE_URL}/progress`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Assignments
  getAssignments: async () => {
    const response = await fetch(`${API_BASE_URL}/assignments`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  submitAssignment: async (assignmentId, submissionData) => {
    const response = await fetch(`${API_BASE_URL}/assignments/${assignmentId}/submit`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(submissionData)
    });
    return response.json();
  },

  // Schedule
  getSchedule: async () => {
    const response = await fetch(`${API_BASE_URL}/schedule`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Grades
  getGrades: async () => {
    const response = await fetch(`${API_BASE_URL}/grades`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Resources
  getResources: async () => {
    const response = await fetch(`${API_BASE_URL}/resources`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Messages
  getMessages: async () => {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  sendMessage: async (messageData) => {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(messageData)
    });
    return response.json();
  },

  // Payments
  getPayments: async () => {
    const response = await fetch(`${API_BASE_URL}/payments`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // LMS Connections
  getLMSConnections: async () => {
    const response = await fetch(`${API_BASE_URL}/lms-connections`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  connectLMS: async (lmsData) => {
    const response = await fetch(`${API_BASE_URL}/lms-connections`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(lmsData)
    });
    return response.json();
  },

  // Notifications
  getNotifications: async () => {
    const response = await fetch(`${API_BASE_URL}/notifications`, {
      headers: getAuthHeaders()
    });
    return response.json();
  }
};