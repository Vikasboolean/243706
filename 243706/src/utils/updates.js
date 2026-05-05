export function createPublishedUpdate(form) {
  return {
    id: Date.now(),
    type: form.type,
    title: form.title.trim(),
    company: 'Placement Cell',
    time: 'Just now',
    audience: form.audience,
    priority: form.type === 'Result' ? 'High' : 'Normal',
    unread: true,
    body: form.body.trim(),
  }
}

export function createRuntimeUpdate(template) {
  return {
    ...template,
    id: Date.now(),
    time: 'Just now',
    unread: true,
  }
}

export function getUpdateMetrics(updates) {
  return {
    unreadCount: updates.filter((update) => update.unread).length,
    highPriorityCount: updates.filter((update) => update.priority === 'High')
      .length,
  }
}
