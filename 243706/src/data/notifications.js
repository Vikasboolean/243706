export const initialUpdates = [
  {
    id: 1,
    type: 'Placement',
    title: 'Infosys pre-placement talk starts in Seminar Hall A',
    company: 'Infosys',
    time: 'Live now',
    audience: 'CSE, IT, ECE',
    priority: 'High',
    unread: true,
    body: 'Students shortlisted for the aptitude round should report with college ID and resume copies.',
  },
  {
    id: 2,
    type: 'Result',
    title: 'TCS Ninja round 1 shortlist published',
    company: 'TCS',
    time: '12 min ago',
    audience: '2026 batch',
    priority: 'High',
    unread: true,
    body: 'Check your dashboard for result status. Selected students will receive interview slots by evening.',
  },
  {
    id: 3,
    type: 'Event',
    title: 'Resume clinic moved to Lab 3',
    company: 'Placement Cell',
    time: '34 min ago',
    audience: 'All students',
    priority: 'Normal',
    unread: false,
    body: 'The session timing remains 2:00 PM to 4:00 PM. Bring a printed resume draft.',
  },
  {
    id: 4,
    type: 'Placement',
    title: 'Wipro registration closes tonight',
    company: 'Wipro',
    time: '1 hr ago',
    audience: 'Eligible branches',
    priority: 'Normal',
    unread: false,
    body: 'Final-year students with 60 percent aggregate can apply before 11:59 PM.',
  },
]

export const liveTemplates = [
  {
    type: 'Result',
    title: 'Accenture interview list updated',
    company: 'Accenture',
    audience: 'Shortlisted students',
    priority: 'High',
    body: 'New interview panels and reporting times are available in the student portal.',
  },
  {
    type: 'Event',
    title: 'Mock GD room allocation released',
    company: 'Training Team',
    audience: 'MBA, BBA',
    priority: 'Normal',
    body: 'Students should check their assigned rooms and join 10 minutes before the slot.',
  },
  {
    type: 'Placement',
    title: 'Cognizant coding round link is active',
    company: 'Cognizant',
    audience: 'CSE, IT',
    priority: 'High',
    body: 'The test window is open for 90 minutes. Use the registered email address to log in.',
  },
]

export const notificationFilters = ['All', 'Placement', 'Event', 'Result']

export const deliveryChannels = ['Push', 'Push + Email', 'SMS']

export const notificationTypes = ['Placement', 'Event', 'Result']

export const audiences = [
  'All students',
  '2026 batch',
  'CSE, IT',
  'Shortlisted students',
]
