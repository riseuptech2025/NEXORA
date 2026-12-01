const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    // 👇 Ensure this is stringified
    body: body ? JSON.stringify(body) : undefined, 
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  requestOTP: (email, mobile) => request('/api/auth/request-otp', { method: 'POST', body: { email, mobile } }),
  verifyOTP: (email, otp) => request('/api/auth/verify-otp', { method: 'POST', body: { email, otp } }),
  signup: (payload) => request('/api/auth/signup', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  searchUsers: (query) => request(`/api/auth/search?q=${query}`),
  me: (token) => request('/api/auth/me', { token }),
  toggleFollow: (id, token) => request(`/api/social/follow/${id}`, { method: 'POST', token }),
  getUserById: (id, token) => request(`/api/social/user/${id}`, { token }),
  getSuggestions: (token) => request('/api/social/suggestions', { token }),
  // getPosts: (token) => request('/api/social/posts', { token }),
  getAllJobs: (token) => request('/api/social/jobs', { token }),
  getMyApplications: (token) =>
  request('/api/social/applications/my', { token }),
// Feedback
submitFeedback: async (formData, token) => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/api/feedback`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to submit feedback');
  return data;
},
getMyFeedback: (token) => request('/api/feedback/my', { token }),
getMySavedPosts: (token) =>
  request('/api/social/posts/saved/my', { token }),
  getPosts: (token, tab = 'foryou') => request(`/api/social/posts?tab=${tab}`, { token }),
  incrementView: (postId, token) => request(`/api/social/posts/${postId}/view`, { method: 'PUT', token }),
  getUserPosts: (id, token) => request(`/api/social/posts/user/${id}`, { token }),
  getNotifications: (token) => request('/api/social/notifications', { token }),
  markNotificationsRead: (token) => request('/api/social/notifications/read', { method: 'PUT', token }),
  toggleLike: (id, token) => request(`/api/social/posts/${id}/like`, { method: 'PUT', token }),
  addComment: (id, text, token) => request(`/api/social/posts/${id}/comment`, { method: 'POST', body: { text }, token }),
  sharePost: (id, token) => request(`/api/social/posts/${id}/share`, { method: 'PUT', token }),
  toggleSave: (id, token) => request(`/api/social/posts/${id}/save`, { method: 'PUT', token }),
  updateSettings: (settings, token) => request('/api/social/settings', { method: 'PUT', body: { settings }, token }),
  getMyBusiness: (token) => request('/api/social/business/my', { token }),
  registerBusiness: (data, token) => request('/api/social/business/register', { method: 'POST', body: data, token }),
  getBusinessDashboard: (token) => request('/api/social/business/dashboard', { token }),
  createJob: (data, token) => request('/api/social/business/jobs', { method: 'POST', body: data, token }),
  deleteJob: (id, businessId, token) => request(`/api/social/business/jobs/${id}`, { method: 'DELETE', body: { businessId }, token }),
  updateApplicationStatus: (id, data, token) => request(`/api/social/business/applications/${id}`, { method: 'PUT', body: data, token }),
  getJobDetails: (id, token) => request(`/api/social/jobs/${id}`, { token }),
  toggleJobLike: (id, token) => request(`/api/social/jobs/${id}/like`, { method: 'PUT', token }),
  toggleJobSave: (id, token) => request(`/api/social/jobs/${id}/save`, { method: 'PUT', token }),
  addJobComment: (id, text, token) => request(`/api/social/jobs/${id}/comment`, { method: 'POST', body: { text }, token }),
  shareJob: (id, token) => request(`/api/social/jobs/${id}/share`, { method: 'PUT', token }),
  submitApplication: (jobId, data, token) => request(`/api/social/jobs/${jobId}/apply`, { method: 'POST', body: data, token }),
  getStories: (token) => request('/api/social/stories', { token }),
  getNetwork: (token) => request('/api/social/network', { token }),
  updateProfile: (data, token) => request('/api/auth/update-profile', { method: 'PUT', body: data, token }),
  createStory: async (formData, token) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/social/stories`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error('Story creation failed');
    return res.json();
  },
  // Note: For FormData upload, we need a special fetch call

  createPost: async (formData, token) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/social/posts`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (!res.ok) throw new Error('Post creation failed');
    return res.json();
  },
   uploadBusinessDoc: async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/social/business/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Upload failed');
    }
    return res.json();
  },

  // Add these to your existing api object
// ✅ AFTER — add /social
updatePostVisibility: (postId, visibility, token) =>
  request(`/api/social/posts/${postId}/visibility`, {
    method: 'PATCH',
    body: { visibility },
    token,
  }),
  updateProfile: (data, token) => request('/api/auth/update-profile', { method: 'PUT', body: data, token }),
};