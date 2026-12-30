import { compressImage } from './imageCompress';
import {
  deleteOfflineQueueItem,
  getOfflineFeed,
  getOfflineQueue,
  putOfflineFeed,
  queueOfflineRequest,
  updateOfflineQueueItem,
} from './offlineStore';

const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000')
  .replace(/\/+$/, '')
  .replace(/\/api$/i, '');

async function request(path, { method = 'GET', body, token, formData, signal } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  let requestBody;
  if (formData !== undefined) {
    requestBody = formData;
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    requestBody = JSON.stringify(body);
  }

  const postsTabMatch = path.match(/^\/api\/social\/posts\?tab=([^&]+)/);
  const postsTab = postsTabMatch ? decodeURIComponent(postsTabMatch[1]) : null;
  const postsFeedKey = postsTab
    ? `posts:${postsTab}:${token ? token.slice(-12) : 'guest'}`
    : null;
  const jobDetailMatch = path.match(/^\/api\/social\/jobs\/([^/?]+)$/);
  const jobDetailKey = jobDetailMatch
    ? `jobs:detail:${decodeURIComponent(jobDetailMatch[1])}:${token ? token.slice(-12) : 'guest'}`
    : null;
  const profileUserMatch = path.match(/^\/api\/social\/user\/([^/?]+)$/);
  const profilePostsMatch = path.match(/^\/api\/social\/posts\/user\/([^/?]+)$/);
  const profileRatingsMatch = path.match(/^\/api\/social\/user\/([^/?]+)\/ratings$/);
  const profileCacheKey = path === '/api/auth/me'
    ? `profile:me:${token ? token.slice(-12) : 'guest'}`
    : profileUserMatch
      ? `profile:user:${decodeURIComponent(profileUserMatch[1])}:${token ? token.slice(-12) : 'guest'}`
      : profilePostsMatch
        ? `profile:posts:${decodeURIComponent(profilePostsMatch[1])}:${token ? token.slice(-12) : 'guest'}`
        : profileRatingsMatch
          ? `profile:ratings:${decodeURIComponent(profileRatingsMatch[1])}:${token ? token.slice(-12) : 'guest'}`
          : path === '/api/social/posts/saved/my'
            ? `profile:saved:${token ? token.slice(-12) : 'guest'}`
            : path === '/api/social/applications/my'
              ? `profile:applications:${token ? token.slice(-12) : 'guest'}`
              : path === '/api/social/blocked'
                ? `profile:blocked:${token ? token.slice(-12) : 'guest'}`
                : path === '/api/social/business/my'
                  ? `profile:business:${token ? token.slice(-12) : 'guest'}`
                  : null;
  const eventListMatch = path.match(/^\/api\/events(?:\?(.*))?$/);
  const eventDetailMatch = path.match(/^\/api\/events\/([^/?]+)$/);
  const eventRegistrationsMatch = path.match(/^\/api\/events\/([^/?]+)\/registrations$/);
  const eventCacheKey = eventListMatch
    ? `events:list:${eventListMatch[1] || ''}:${token ? token.slice(-12) : 'guest'}`
    : eventDetailMatch
      ? `events:detail:${decodeURIComponent(eventDetailMatch[1])}:${token ? token.slice(-12) : 'guest'}`
      : eventRegistrationsMatch
        ? `events:registrations:${decodeURIComponent(eventRegistrationsMatch[1])}:${token ? token.slice(-12) : 'guest'}`
        : path.startsWith('/api/events/my/list')
          ? `events:my:${path.split('?')[1] || ''}:${token ? token.slice(-12) : 'guest'}`
          : null;
  const conversationsMatch = path.match(/^\/api\/chat\/conversations\?tab=([^&]+)/);
  const chatMessagesMatch = path.match(/^\/api\/chat\/([^/?]+)\/messages$/);
  const chatCacheKey = conversationsMatch
    ? `chat:conversations:${decodeURIComponent(conversationsMatch[1])}:${token ? token.slice(-12) : 'guest'}`
    : chatMessagesMatch
      ? `chat:messages:${decodeURIComponent(chatMessagesMatch[1])}:${token ? token.slice(-12) : 'guest'}`
      : null;
  const cacheKey = postsFeedKey ||
    (path === '/api/social/jobs'
      ? `jobs:list:${token ? token.slice(-12) : 'guest'}`
      : jobDetailKey || profileCacheKey || eventCacheKey || chatCacheKey);

  const offlineResult = arguments[1]?.offlineResult;
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

  if (isOffline && method !== 'GET' && offlineResult !== undefined) {
    await queueOfflineRequest({
      url: path,
      method,
      body: arguments[1]?.offlineBody ?? body ?? null,
      token: token ?? null,
      operation: arguments[1]?.offlineOperation ?? 'discover-action',
    });
    return offlineResult;
  }

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: requestBody,
      signal,
    });
  } catch (error) {
    if (cacheKey && method === 'GET') {
      const cachedResponse = await getOfflineFeed(cacheKey);
      if (cachedResponse !== undefined) return cachedResponse;
    }
    if (isOffline && method !== 'GET' && offlineResult !== undefined) {
      await queueOfflineRequest({
        url: path,
        method,
        body: arguments[1]?.offlineBody ?? body ?? null,
        token: token ?? null,
        operation: arguments[1]?.offlineOperation ?? 'discover-action',
      });
      return offlineResult;
    }
    throw error;
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data.detail && data.detail !== data.error
      ? `${data.error || 'Request failed'}: ${data.detail}`
      : data.error || `Request failed (${res.status})`;
      const error = new Error(message);
      error.status = res.status;
      error.data = data;
      throw error;
  }
  if (cacheKey && method === 'GET') {
    await putOfflineFeed(cacheKey, data);
  }
  return data;
}

export async function syncOfflineQueue() {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const queue = await getOfflineQueue();
  for (const item of queue) {
    if (item.operation === 'update-profile') {
      try {
        const data = { ...item.body.data };
        for (const [fieldName, blob] of Object.entries(item.body.files || {})) {
          const upload = await api.uploadBusinessDoc(blob, item.token);
          data[fieldName] = upload.url;
        }
        const response = await fetch(`${BASE}${item.url}`, {
          method: item.method,
          headers: {
            Authorization: `Bearer ${item.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });
        if (response.ok) await deleteOfflineQueueItem(item.id);
      } catch {
        return;
      }
      continue;
    }
    if (item.operation === 'create-post') {
      try {
        const mediaUrls = [];
        for (const blob of item.body.files || []) {
          mediaUrls.push(await api.uploadPostMedia(blob, 'image', item.token));
        }
        const response = await fetch(`${BASE}${item.url}`, {
          method: item.method,
          headers: {
            Authorization: `Bearer ${item.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...item.body.data,
            mediaUrls,
            clientId: item.body.clientId,
          }),
        });
        if (response.ok) {
          const created = await response.json();
          const serverId = created?._id;
          if (serverId && item.body.tempPostId) {
            const queuedItems = await getOfflineQueue();
            for (const queuedItem of queuedItems) {
              if (queuedItem.url.includes(item.body.tempPostId)) {
                queuedItem.url = queuedItem.url.replace(item.body.tempPostId, serverId);
                await updateOfflineQueueItem(queuedItem);
              }
            }
          }
          await deleteOfflineQueueItem(item.id);
        }
      } catch {
        return;
      }
      continue;
    }
    if (item.operation === 'register-event') {
      try {
        const data = { ...item.body.data };
        const documents = (data.documents || []).map((document) => ({ ...document }));
        for (const [label, blob] of Object.entries(item.body.files || {})) {
          const url = await uploadEventDocument(blob, item.token);
          const document = documents.find((entry) => entry.label === label);
          if (document) document.url = url;
        }
        const response = await fetch(`${BASE}${item.url}`, {
          method: item.method,
          headers: {
            Authorization: `Bearer ${item.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...data,
            documents,
            clientId: item.body.clientId,
          }),
        });
        if (response.ok) await deleteOfflineQueueItem(item.id);
      } catch {
        return;
      }
      continue;
    }
    if (item.operation === 'submit-job-application') {
      try {
        const data = { ...item.body.data };
        for (const [fieldName, blob] of Object.entries(item.body.files || {})) {
          const upload = await api.uploadBusinessDoc(blob, item.token);
          data[fieldName] = upload.url;
        }
        const response = await fetch(`${BASE}${item.url}`, {
          method: item.method,
          headers: {
            Authorization: `Bearer ${item.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ...data, clientId: item.body.clientId }),
        });
        if (response.ok) await deleteOfflineQueueItem(item.id);
      } catch {
        return;
      }
      continue;
    }
    if (item.operation === 'send-message-media') {
      try {
        const mediaUrl = item.body.mediaType === 'image'
          ? await uploadChatImage(item.body.mediaBlob, item.token)
          : await uploadChatDocument(item.body.mediaBlob, item.token);
        const response = await fetch(`${BASE}${item.url}`, {
          method: item.method,
          headers: {
            Authorization: `Bearer ${item.token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: item.body.text,
            mediaUrl,
            mediaType: item.body.mediaType,
            clientId: item.body.clientId,
          }),
        });
        if (response.ok) await deleteOfflineQueueItem(item.id);
      } catch {
        return;
      }
      continue;
    }
    const headers = {};
    if (item.token) headers.Authorization = `Bearer ${item.token}`;
    if (item.body !== null) headers['Content-Type'] = 'application/json';
    try {
      const response = await fetch(`${BASE}${item.url}`, {
        method: item.method,
        headers,
        body: item.body === null ? undefined : JSON.stringify(item.body),
      });
      if (response.ok) {
        await deleteOfflineQueueItem(item.id);
      }
    } catch {
      return;
    }
  }
  window.dispatchEvent(new Event('nexora-offline-sync'));
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', syncOfflineQueue);
  window.addEventListener('load', syncOfflineQueue);
}

export const api = {
  getPlans: (token) => request('/api/plans', { token }),
  getMyPlan: (token) => request('/api/plans/my', { token }),
  subscribePlan: (data, token) =>
    request('/api/plans/subscribe', { method: 'POST', body: data, token }),
  initiatePlanQr: (data, token) =>
    request('/api/plans/initiate-qr', { method: 'POST', body: data, token }),
  submitQrReceipt: (data, token) =>
    request('/api/plans/qr-receipt', { method: 'POST', body: data, token }),
  planPaymentStatus: (id, token) =>
    request(`/api/plans/payment-status/${id}`, { token }),
  requestOTP: (email, mobile) => request('/api/auth/request-otp', { method: 'POST', body: { email, mobile } }),
  verifyOTP: (email, otp) => request('/api/auth/verify-otp', { method: 'POST', body: { email, otp } }),
  signup: (payload) => request('/api/auth/signup', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  googleLogin: (credential) =>
    request('/api/auth/google', { method: 'POST', body: { credential } }),
  searchUsers: (query, token) =>
    request(`/api/auth/search?q=${encodeURIComponent(query)}`, { token }),
  checkUsername: (username, token) =>
    request(`/api/auth/username/check?u=${encodeURIComponent(username)}`, { token }),
  usernameSuggestions: (query, token) =>
    request(`/api/auth/username/suggestions?q=${encodeURIComponent(query)}`, { token }),
  updateAccount: (data, token, offlineUser) =>
    request('/api/auth/account', {
      method: 'PUT',
      body: data,
      token,
      offlineResult: { user: offlineUser },
      offlineOperation: 'update-account',
    }),
  me: (token) => request('/api/auth/me', { token }),
  khaltiInitiate: (amount, token) =>
    request('/api/wallet/khalti/initiate', { method: 'POST', body: { amount }, token }),
  khaltiVerify: (pidx, token) =>
    request('/api/wallet/khalti/verify', { method: 'POST', body: { pidx }, token }),
  sendCoins: (payload, token) =>
    request('/api/wallet/send', { method: 'POST', body: payload, token }),
  getWalletTransactions: (token) =>
    request('/api/wallet/transactions', { token }),
  searchWalletUsers: (q, token) =>
    request(`/api/wallet/search-users?q=${encodeURIComponent(q || '')}`, { token }),
  mpinStatus: (token) => request('/api/auth/mpin/status', { token }),
  setupMpin: (mpin, token) =>
    request('/api/auth/mpin/setup', { method: 'POST', body: { mpin }, token }),
  changeMpin: (currentMpin, newMpin, token) =>
    request('/api/auth/mpin/change', {
      method: 'POST',
      body: { currentMpin, newMpin },
      token,
    }),
  listLinkedWallets: (token) => request('/api/wallet/linked', { token }),
  addLinkedWallet: (data, token) =>
    request('/api/wallet/linked', { method: 'POST', body: data, token }),
  updateLinkedWallet: (id, data, token) =>
    request(`/api/wallet/linked/${id}`, { method: 'PATCH', body: data, token }),
  removeLinkedWallet: (id, token) =>
    request(`/api/wallet/linked/${id}`, { method: 'DELETE', token }),
  toggleFollow: (id, token) => request(`/api/social/follow/${id}`, { method: 'POST', token }),
  getUserById: (id, token) => request(`/api/social/user/${id}`, { token }),
  getUserProfile: (identifier, token) =>
    request(`/api/social/user/${encodeURIComponent(identifier)}`, { token }),
  rateUser: (id, data, token) => request(`/api/social/user/${id}/rate`, { method: 'POST', body: data, token }),
  deleteRating: (id, token) => request(`/api/social/user/${id}/rate`, { method: 'DELETE', token }),
  getUserRatings: (id, token) => request(`/api/social/user/${id}/ratings`, { token }),
  getMyRatingOf: (id, token) => request(`/api/social/user/${id}/my-rating`, { token }),
  getSuggestions: (token) => request('/api/social/suggestions', { token }),
  getAllJobs: (token) => request('/api/social/jobs', { token }),
  getBusinessJobs: (id, token) => request(`/api/social/business/${id}/jobs`, { token }),
  getMyApplications: (token) =>
    request('/api/social/applications/my', { token }),

  // Feedback
  submitFeedback: (formData, token) =>
    request('/api/feedback', { method: 'POST', formData, token }),
  getMyFeedback: (token) => request('/api/feedback/my', { token }),

  getMySavedPosts: (token) =>
    request('/api/social/posts/saved/my', { token }),
  getPosts: (token, tab = 'foryou') => request(`/api/social/posts?tab=${tab}`, { token }),
  getPostById: (id, token) => request(`/api/social/posts/${id}`, { token }),
  markPostSeen: (id, token) =>
    request(`/api/social/posts/${id}/seen`, { method: 'PUT', token }),
  incrementView: (postId, token) => request(`/api/social/posts/${postId}/view`, { method: 'PUT', token }),
  getUserPosts: (id, token) => request(`/api/social/posts/user/${id}`, { token }),
  getNotifications: (token) => request('/api/social/notifications', { token }),
  markNotificationsRead: (token) => request('/api/social/notifications/read', { method: 'PUT', token }),
  toggleLike: (id, token, offlineIsLiked) => request(`/api/social/posts/${id}/like`, {
    method: 'PUT',
    token,
    offlineResult: { isLiked: offlineIsLiked },
    offlineOperation: 'toggle-like',
  }),
  addComment: (id, text, token, offlineComment) => request(`/api/social/posts/${id}/comment`, {
    method: 'POST',
    body: { text },
    token,
    offlineResult: { comment: offlineComment },
    offlineOperation: 'add-comment',
  }),
  toggleCommentLike: (postId, commentId, token) =>
    request(`/api/social/posts/${postId}/comments/${commentId}/like`, { method: 'PUT', token }),
  replyToComment: (postId, commentId, text, token) =>
    request(`/api/social/posts/${postId}/comments/${commentId}/replies`, { method: 'POST', body: { text }, token }),
  deleteComment: (postId, commentId, token) =>
    request(`/api/social/posts/${postId}/comments/${commentId}`, { method: 'DELETE', token }),
  deleteCommentReply: (postId, commentId, replyId, token) =>
    request(`/api/social/posts/${postId}/comments/${commentId}/replies/${replyId}`, { method: 'DELETE', token }),
  sharePost: (id, token, offlineSharesCount) => request(`/api/social/posts/${id}/share`, {
    method: 'PUT',
    token,
    offlineResult: { sharesCount: offlineSharesCount },
    offlineOperation: 'share-post',
  }),
  toggleSave: (id, token, offlineIsSaved) => request(`/api/social/posts/${id}/save`, {
    method: 'PUT',
    token,
    offlineResult: { isSaved: offlineIsSaved },
    offlineOperation: 'toggle-save',
  }),
  updatePostVisibility: (postId, visibility, token) =>
    request(`/api/social/posts/${postId}/visibility`, {
      method: 'PATCH',
      body: { visibility },
      token,
    }),
  updateSettings: (settings, token) => request('/api/social/settings', {
    method: 'PUT',
    body: { settings },
    token,
    offlineResult: { settings },
    offlineOperation: 'update-settings',
  }),
  getBlockedUsers: (token) => request('/api/social/blocked', { token }),
  blockUser: (id, token) => request(`/api/social/block/${id}`, { method: 'POST', token }),
  unblockUser: (id, token) => request(`/api/social/block/${id}`, { method: 'DELETE', token }),
  changePassword: (data, token) =>
    request('/api/auth/change-password', { method: 'PUT', body: data, token }),
  deactivateAccount: (data, token) =>
    request('/api/auth/account/deactivate', { method: 'POST', body: data, token }),
  requestDeletionOTP: (token) =>
    request('/api/auth/account/deletion-otp', { method: 'POST', token }),
  reactivateAccount: (token) =>
    request('/api/auth/account/reactivate', { method: 'POST', token }),
  requestDeletion: (data, token) =>
    request('/api/auth/account/delete', { method: 'POST', body: data, token }),

  getMyBusiness: (token) => request('/api/social/business/my', { token }),
  registerBusiness: (data, token) => request('/api/social/business/register', { method: 'POST', body: data, token }),
  listBusinessManagers: (id, token) => request(`/api/social/business/${id}/managers`, { token }),
  addBusinessManager: (id, userId, permissions, token) =>
    request(`/api/social/business/${id}/managers`, { method: 'POST', body: { userId, permissions }, token }),
  updateBusinessManager: (id, userId, permissions, token) =>
    request(`/api/social/business/${id}/managers/${userId}`, { method: 'PATCH', body: { permissions }, token }),
  removeBusinessManager: (id, userId, token) =>
    request(`/api/social/business/${id}/managers/${userId}`, { method: 'DELETE', token }),
  businessMyAccess: (id, token) => request(`/api/social/business/${id}/my-access`, { token }),
  searchUsersForManager: (query, token) =>
    request(`/api/social/business/managers/search?q=${encodeURIComponent(query || '')}`, { token }),
  updateBusinessBanner: (bannerUrl, token) =>
    request('/api/social/business/banner', { method: 'PATCH', body: { bannerUrl }, token }),
  getBusinessDashboard: (token, businessId) =>
    request(`/api/social/business/dashboard${businessId ? `?businessId=${encodeURIComponent(businessId)}` : ''}`, { token }),
  createJob: (data, token) => request('/api/social/business/jobs', { method: 'POST', body: data, token }),
  deleteJob: (id, businessId, token) => request(`/api/social/business/jobs/${id}`, { method: 'DELETE', body: { businessId }, token }),
  updateApplicationStatus: (id, data, token) => request(`/api/social/business/applications/${id}`, { method: 'PUT', body: data, token }),
  getJobDetails: (id, token) => request(`/api/social/jobs/${id}`, { token }),
  toggleJobLike: (id, token) => request(`/api/social/jobs/${id}/like`, { method: 'PUT', token }),
  toggleJobSave: (id, token) => request(`/api/social/jobs/${id}/save`, { method: 'PUT', token }),
  addJobComment: (id, text, token) => request(`/api/social/jobs/${id}/comment`, { method: 'POST', body: { text }, token }),
  shareJob: (id, token) => request(`/api/social/jobs/${id}/share`, { method: 'PUT', token }),
  submitApplication: (jobId, data, token, offlineApplication, offlineFiles) =>
    request(`/api/social/jobs/${jobId}/apply`, {
      method: 'POST',
      body: { ...data, clientId: offlineApplication?.clientId },
      token,
      offlineResult: { success: true, application: offlineApplication },
      offlineOperation: 'submit-job-application',
      offlineBody: {
        data,
        files: offlineFiles || {},
        clientId: offlineApplication?.clientId,
      },
    }),

  getStories: (token) => request('/api/social/stories', { token }),
  getStoriesByUser: (userId, token) =>
    request(`/api/social/stories/user/${userId}`, { token }),
  getStoryById: (id, token) => request(`/api/social/stories/${id}`, { token }),
  getNetwork: (token) => request('/api/social/network', { token }),
  updateProfile: (data, token, offlineUser, offlineFiles) =>
    request('/api/auth/update-profile', {
      method: 'PUT',
      body: data,
      token,
      offlineResult: { user: offlineUser },
      offlineOperation: 'update-profile',
      offlineBody: {
        data,
        files: offlineFiles || {},
      },
    }),

  createStoryUploadSignature: (mediaType, token, folder = 'nexora_stories') =>
    request('/api/social/stories/upload-signature', {
      method: 'POST',
      body: { mediaType, folder },
      token,
    }),
  uploadStoryMedia: async (file, mediaType, token, visibility = 'public') => {
    const normalizedMediaType = mediaType === 'video'
      ? 'video'
      : mediaType === 'photo'
        ? 'image'
        : 'image';
    const uploadAuth = await api.createStoryUploadSignature(normalizedMediaType, token);
    const toUpload = normalizedMediaType === 'image' ? await compressImage(file) : file;
    const formData = new FormData();
    formData.append('file', toUpload);
    formData.append('api_key', uploadAuth.apiKey);
    formData.append('timestamp', String(uploadAuth.timestamp));
    formData.append('folder', uploadAuth.folder);
    formData.append('signature', uploadAuth.signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(uploadAuth.cloudName)}/${normalizedMediaType}/upload`,
      { method: 'POST', body: formData }
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error?.message || `Cloudinary upload failed (${response.status})`);
    }
    if (!result.secure_url) {
      throw new Error('Cloudinary did not return a media URL');
    }

    return request('/api/social/stories', {
      method: 'POST',
      body: { mediaUrl: result.secure_url, mediaType: normalizedMediaType, visibility },
      token,
    });
  },

  updatePost: (postId, body, token, offlinePost) =>
    request(`/api/social/posts/${postId}`, {
      method: 'PATCH',
      body,
      token,
      offlineResult: offlinePost,
      offlineOperation: 'update-post',
      offlineBody: body,
    }),
  deletePost: (postId, token) =>
    request(`/api/social/posts/${postId}`, {
      method: 'DELETE',
      token,
      offlineResult: { success: true },
      offlineOperation: 'delete-post',
    }),
  createPost: (body, token, offlinePost, offlineFiles) =>
    request('/api/social/posts', {
      method: 'POST',
      body: { ...body, clientId: offlinePost?.clientId },
      token,
      offlineResult: offlinePost,
      offlineOperation: 'create-post',
      offlineBody: {
        data: body,
        files: offlineFiles || [],
        clientId: offlinePost?.clientId,
        tempPostId: offlinePost?._id,
      },
    }),
  promoteToPost: (type, refId, token, businessId) =>
    request('/api/social/promote', {
      method: 'POST',
      body: { type, refId, businessId },
      token,
    }),
  promotePreview: (type, id, token) =>
    request(`/api/social/promote/preview?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`, { token }),
  promoteEstimate: (itemType, durationDays, token) =>
    request('/api/social/promote/estimate', { method: 'POST', body: { itemType, durationDays }, token }),
  promoteDraft: (data, token) =>
    request('/api/social/promote/draft', { method: 'POST', body: data, token }),
  payPromotion: (promotionId, paymentMethod, token) =>
    request('/api/social/promote/pay', { method: 'POST', body: { promotionId, paymentMethod }, token }),
  getPromotion: (id, token) => request(`/api/social/promote/${id}`, { token }),
  confirmKhaltiPromotion: (pidx, token) =>
    request('/api/social/promote/confirm-khalti', { method: 'POST', body: { pidx }, token }),
  myPromotions: (token) => request('/api/social/promote/my', { token }),
  uploadPostMedia: async (file, mediaType, token) => {
    const normalizedMediaType = mediaType === 'video'
      ? 'video'
      : mediaType === 'photo'
        ? 'image'
        : 'image';
    const toUpload = normalizedMediaType === 'image' ? await compressImage(file) : file;
    const uploadAuth = await api.createStoryUploadSignature(normalizedMediaType, token, 'nexora_posts');
    const formData = new FormData();
    formData.append('file', toUpload);
    formData.append('api_key', uploadAuth.apiKey);
    formData.append('timestamp', String(uploadAuth.timestamp));
    formData.append('folder', uploadAuth.folder);
    formData.append('signature', uploadAuth.signature);
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(uploadAuth.cloudName)}/${normalizedMediaType}/upload`,
      { method: 'POST', body: formData }
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error?.message || `Cloudinary upload failed (${response.status})`);
    if (!result.secure_url) throw new Error('Cloudinary did not return a URL');
    return result.secure_url;
  },
  uploadBusinessDoc: (file, token) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('/api/social/business/upload', { method: 'POST', formData, token });
  },

  // Chat
  getConversations: (tab = 'all', token) =>
    request(`/api/chat/conversations?tab=${encodeURIComponent(tab)}`, { token }),
  getMessages: (userId, token) =>
    request(`/api/chat/${userId}/messages`, { token }),
  sendMessage: (userId, text, token, offlineMessage, offlineMedia) =>
    request(`/api/chat/${userId}/messages`, {
      method: 'POST',
      body: offlineMedia?.mediaUrl
        ? { text, mediaUrl: offlineMedia.mediaUrl, mediaType: offlineMedia.mediaType, clientId: offlineMessage?._id }
        : { text, clientId: offlineMessage?._id },
      token,
      offlineResult: offlineMessage,
      offlineOperation: offlineMedia?.mediaBlob ? 'send-message-media' : 'send-message-text',
      offlineBody: offlineMedia?.mediaBlob
        ? {
            text,
            mediaType: offlineMedia.mediaType,
            mediaBlob: offlineMedia.mediaBlob,
            clientId: offlineMessage?._id,
          }
        : { text, clientId: offlineMessage?._id },
    }),
  toggleConversationStar: (conversationId, token) =>
    request(`/api/chat/${conversationId}/star`, { method: 'PUT', token }),
  searchCompanions: (q, token) =>
    request(`/api/chat/search-companions?q=${encodeURIComponent(q || '')}`, { token }),

  // Stories
  markStorySeen: (storyId, token) =>
    request(`/api/social/stories/${storyId}/seen`, { method: 'PUT', token }),
  getStoryViewers: (storyId, token) =>
    request(`/api/social/stories/${storyId}/viewers`, { token }),

  unifiedSearch: (q, token) =>
    request(`/api/social/search?q=${encodeURIComponent(q || '')}`, { token }),
  getPostLikers: (postId, token) =>
    request(`/api/social/posts/${postId}/likers`, { token }),
  getTrendingCompanies: (token) =>
    request('/api/social/companies/trending', { token }),
  getUpcomingEvents: (token) =>
    request('/api/social/events/upcoming', { token }),

  // Events
  createEventUploadSignature: (folder, mediaType, token) =>
    request('/api/social/stories/upload-signature', {
      method: 'POST',
      body: { folder, mediaType },
      token,
    }),
  getPublicEvents: (params = {}, token) => {
    const query = new URLSearchParams(params).toString();
    return request(`/api/events${query ? `?${query}` : ''}`, { token });
  },
  getEvent: (id, token) => request(`/api/events/${id}`, { token }),
  createEvent: (data, token) => request('/api/events', { method: 'POST', body: data, token }),
  updateEvent: (id, data, token) => request(`/api/events/${id}`, { method: 'PUT', body: data, token }),
  deleteEvent: (id, token) => request(`/api/events/${id}`, { method: 'DELETE', token }),
  getMyEvents: (token, businessId) =>
    request(`/api/events/my/list${businessId ? `?businessId=${encodeURIComponent(businessId)}` : ''}`, { token }),
  registerForEvent: (id, data, token, offlineRegistration, offlineFiles) =>
    request(`/api/events/${id}/register`, {
      method: 'POST',
      body: { ...data, clientId: offlineRegistration?.clientId },
      token,
      offlineResult: offlineRegistration,
      offlineOperation: 'register-event',
      offlineBody: {
        data,
        files: offlineFiles || {},
        clientId: offlineRegistration?.clientId,
      },
    }),
  getEventRegistrations: (id, token) => request(`/api/events/${id}/registrations`, { token }),
  updateRegistrationStatus: (id, regId, status, token) =>
    request(`/api/events/${id}/registrations/${regId}`, { method: 'PUT', body: { status }, token }),
  searchJudges: (q, token, businessId) =>
    request(`/api/events/judges/search?q=${encodeURIComponent(q || '')}${businessId ? `&businessId=${encodeURIComponent(businessId)}` : ''}`, { token }),
  inviteJudge: (eventId, judgeId, token) =>
    request(`/api/events/${eventId}/judges/${judgeId}/invite`, { method: 'POST', token }),
  respondToJudgeInvite: (eventId, accept, token) =>
    request(`/api/events/${eventId}/judge-response`, { method: 'POST', body: { accept }, token }),
  submitScore: (eventId, data, token) =>
    request(`/api/events/${eventId}/scores`, { method: 'POST', body: data, token }),
  getEventScores: (eventId, token) => request(`/api/events/${eventId}/scores`, { token }),
  getResults: (eventId, token) => request(`/api/events/${eventId}/results`, { token }),
  publishResults: (eventId, token) => request(`/api/events/${eventId}/publish-results`, { method: 'POST', token }),

  getBusinesses: (q, token) =>
    request(`/api/social/businesses?q=${encodeURIComponent(q || '')}`, { token }),
  getBusinessProfile: (id, token) => request(`/api/social/business/${id}/profile`, { token }),
  getBusinessPosts: (id, token) => request(`/api/social/business/${id}/posts`, { token }),
  toggleBusinessFollow: (id, token) =>
    request(`/api/social/business/${id}/follow`, { method: 'POST', token }),

  // Nexon AI
  nexonAiChat: ({ message, history = [], webSearch = false, platformSearch = true, language = 'en', conversationId, signal } = {}, token) =>
    request('/api/nexon-ai/chat', {
      method: 'POST',
      body: { message, history, webSearch, platformSearch, language, conversationId },
      token,
      signal,
    }),
  nexonAiConversations: (token) =>
    request('/api/nexon-ai/conversations', { token }),
  nexonAiConversation: (id, token) =>
    request(`/api/nexon-ai/conversations/${id}`, { token }),
  nexonAiDeleteConversation: (id, token) =>
    request(`/api/nexon-ai/conversations/${id}`, { method: 'DELETE', token }),
  nexonAiMemories: (token) =>
    request('/api/nexon-ai/memories', { token }),
  nexonAiCreateMemory: (memory, token) =>
    request('/api/nexon-ai/memories', { method: 'POST', body: memory, token }),
  nexonAiDeleteMemory: (id, token) =>
    request(`/api/nexon-ai/memories/${id}`, { method: 'DELETE', token }),
  nexonAiClearMemories: (token) =>
    request('/api/nexon-ai/memories', { method: 'DELETE', token }),
};

async function uploadCloudinaryResource(file, token, folder, resourceType) {
  const mediaType = resourceType === 'raw' ? 'raw' : 'image';
  const uploadAuth = await api.createEventUploadSignature(folder, mediaType, token);
  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', uploadAuth.apiKey);
  formData.append('timestamp', String(uploadAuth.timestamp));
  formData.append('folder', uploadAuth.folder);
  formData.append('signature', uploadAuth.signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(uploadAuth.cloudName)}/${resourceType}/upload`,
    { method: 'POST', body: formData }
  );
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error?.message || `Cloudinary upload failed (${response.status})`);
  }
  if (!result.secure_url) {
    throw new Error('Cloudinary did not return a file URL');
  }

  return result.secure_url;
}

export async function uploadImage(file, token, folder = 'nexora_events') {
  if (!file?.type?.startsWith('image/')) {
    throw new Error('Please select an image file');
  }
  return uploadCloudinaryResource(file, token, folder, 'image');
}

export async function uploadEventDocument(file, token) {
  if (!file) throw new Error('Please select a document');
  return uploadCloudinaryResource(file, token, 'nexora_event_docs', 'raw');
}

export async function uploadChatImage(file, token) {
  if (!file?.type?.startsWith('image/')) {
    throw new Error('Please select an image file');
  }
  return uploadCloudinaryResource(file, token, 'nexora_chat', 'image');
}

export async function uploadChatDocument(file, token) {
  if (!file) throw new Error('Please select a document');
  return uploadCloudinaryResource(file, token, 'nexora_chat', 'raw');
}