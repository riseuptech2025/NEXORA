const getId = (value) => String(value?._id || value?.id || value || '');

export function getNotificationDestination(notification) {
  const targetId = getId(notification.targetId);

  if (notification.targetType === 'profile') {
    const profileId = targetId || getId(notification.sender);
    return profileId ? `/profile/${encodeURIComponent(profileId)}` : null;
  }

  if (notification.targetType === 'post' && targetId) {
    const query = new URLSearchParams();
    if (notification.commentId) {
      query.set('commentId', getId(notification.commentId));
    }
    if (notification.replyId) {
      query.set('replyId', getId(notification.replyId));
    }
    const search = query.toString();
    return `/post/${encodeURIComponent(targetId)}${search ? `?${search}` : ''}`;
  }

  if (notification.targetType === 'job' && targetId) {
    return `/job/${encodeURIComponent(targetId)}`;
  }

  if (notification.type === 'follow') {
    const senderId = getId(notification.sender);
    return senderId ? `/profile/${encodeURIComponent(senderId)}` : null;
  }

  return null;
}
