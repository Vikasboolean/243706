export const NOTIFICATION_API_URL =
  'http://20.207.122.201/evaluation-service/notification'

function getNotificationItems(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.notifications)) return payload.notifications
  if (Array.isArray(payload?.result)) return payload.result
  if (Array.isArray(payload?.data?.notifications)) {
    return payload.data.notifications
  }

  return []
}

function getNotificationType(notification) {
  const type = notification.type ?? notification.category ?? notification.eventType

  if (type === 'Result' || type === 'Event' || type === 'Placement') {
    return type
  }

  return 'Placement'
}

function getNotificationTime(notification) {
  const timestamp =
    notification.time ??
    notification.createdAt ??
    notification.created_at ??
    notification.updatedAt

  if (!timestamp) return 'Just now'

  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return String(timestamp)

  return date.toLocaleString([], {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
  })
}

function normalizeNotification(notification, index) {
  return {
    id: notification.id ?? notification._id ?? `api-${index}`,
    type: getNotificationType(notification),
    title:
      notification.title ??
      notification.subject ??
      notification.heading ??
      'Placement notification',
    company:
      notification.company ??
      notification.companyName ??
      notification.sender ??
      'Placement Cell',
    time: getNotificationTime(notification),
    audience:
      notification.audience ??
      notification.targetAudience ??
      notification.department ??
      'All students',
    priority: notification.priority ?? (notification.isImportant ? 'High' : 'Normal'),
    unread: notification.unread ?? !notification.isRead,
    body:
      notification.body ??
      notification.message ??
      notification.description ??
      notification.content ??
      'Open the student portal for complete placement details.',
  }
}

export async function fetchNotifications({ signal } = {}) {
  const response = await fetch(NOTIFICATION_API_URL, { signal })

  if (!response.ok) {
    throw new Error(`Notification API returned ${response.status}`)
  }

  const payload = await response.json()
  return getNotificationItems(payload).map(normalizeNotification)
}
