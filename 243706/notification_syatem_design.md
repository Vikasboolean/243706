# Notification System Design

## Project Overview

This project is a campus placement notification platform. It helps students receive runtime updates about placement drives, placement events, and result announcements.

The application is built with React and Vite. It displays notifications from an API, supports filtering by notification type, and includes an admin-style publisher UI for creating local runtime updates.

## Main Features

- Live notification feed for students
- Placement, event, and result notification categories
- GET API integration for fetching notifications
- Loading and error state for API calls
- Fallback sample notifications when the API is unavailable
- Admin publisher form for creating local updates
- Delivery routing UI for push, email, and SMS channels
- Responsive dashboard layout

## API Used

The project uses this notification API:

```text
GET http://20.207.122.201/evaluation-service/notification
```

The API logic is placed in:

```text
src/services/notificationsApi.js
```

The service fetches notification data and normalizes it into the format required by the UI.

## Application Flow

1. The app starts in `src/App.jsx`.
2. `App.jsx` loads fallback notification data first.
3. On page load, `useEffect` calls the notification API.
4. If the API returns notifications, the app replaces fallback data with API data.
5. If the API fails, the app keeps fallback data and shows an error message in the feed.
6. Students can filter notifications by type.
7. Admin users can publish a local notification from the publisher form.

## Folder Structure

```text
src/
  components/
    DeliveryRouting.jsx
    Metrics.jsx
    NotificationFeed.jsx
    PublisherForm.jsx
    Sidebar.jsx
    Topbar.jsx

  data/
    notifications.js

  services/
    notificationsApi.js

  utils/
    updates.js

  App.jsx
  App.css
  index.css
```

## Important Files

### `src/App.jsx`

Acts as the main page controller. It manages:

- Notification state
- Active filter state
- Delivery channel state
- Publisher form state
- API loading and error state

### `src/services/notificationsApi.js`

Handles the GET API request and converts API response data into UI-friendly notification objects.

### `src/components/NotificationFeed.jsx`

Displays:

- Filter buttons
- Loading message
- API error message
- Notification cards

### `src/components/PublisherForm.jsx`

Provides a form to create a new local notification.

### `src/data/notifications.js`

Stores fallback notifications, notification filters, delivery channels, notification types, and audience options.

### `src/utils/updates.js`

Contains helper functions for:

- Creating published updates
- Creating simulated runtime updates
- Calculating notification metrics

## Notification Object Format

Each notification is normalized into this structure:

```js
{
  id: 1,
  type: 'Placement',
  title: 'Notification title',
  company: 'Company name',
  time: 'Just now',
  audience: 'All students',
  priority: 'High',
  unread: true,
  body: 'Notification message'
}
```

## How To Run

Install dependencies if needed:

```powershell
npm install
```

Run the development server:

```powershell
npm run dev
```

Open the app in the browser:

```text
http://localhost:3000
```

If port `3000` is busy, Vite will automatically choose another available port.

## Validation Commands

Run lint:

```powershell
npm run lint
```

Run production build:

```powershell
npm run build
```

## Notes

- The app does not break if the API is unavailable.
- Fallback notifications are shown until valid API data is loaded.
- The current publisher form creates local UI updates only. It does not send POST requests to the backend.
- The API response mapper supports common response shapes like arrays, `data`, `notifications`, `result`, and `data.notifications`.
