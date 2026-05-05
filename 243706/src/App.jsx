import { useEffect, useMemo, useState } from 'react'
import DeliveryRouting from './components/DeliveryRouting'
import Metrics from './components/Metrics'
import NotificationFeed from './components/NotificationFeed'
import PublisherForm from './components/PublisherForm'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import {
  initialUpdates,
  liveTemplates,
  notificationFilters,
} from './data/notifications'
import { fetchNotifications } from './services/notificationsApi'
import {
  createPublishedUpdate,
  createRuntimeUpdate,
  getUpdateMetrics,
} from './utils/updates'
import './App.css'

const emptyPublisherForm = {
  title: '',
  type: 'Placement',
  audience: 'All students',
  body: '',
}

function App() {
  const [updates, setUpdates] = useState(initialUpdates)
  const [activeFilter, setActiveFilter] = useState('All')
  const [channel, setChannel] = useState('Push + Email')
  const [form, setForm] = useState(emptyPublisherForm)
  const [apiStatus, setApiStatus] = useState({
    error: '',
    isLoading: true,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadNotifications() {
      try {
        const apiUpdates = await fetchNotifications({
          signal: controller.signal,
        })

        if (apiUpdates.length > 0) {
          setUpdates(apiUpdates)
        }

        setApiStatus({
          error: '',
          isLoading: false,
        })
      } catch (error) {
        if (error.name === 'AbortError') return

        setApiStatus({
          error: error.message,
          isLoading: false,
        })
      }
    }

    loadNotifications()

    return () => controller.abort()
  }, [])

  const filteredUpdates = useMemo(() => {
    if (activeFilter === 'All') return updates
    return updates.filter((update) => update.type === activeFilter)
  }, [activeFilter, updates])

  const { highPriorityCount, unreadCount } = getUpdateMetrics(updates)

  function publishUpdate(event) {
    event.preventDefault()

    if (!form.title.trim() || !form.body.trim()) return

    setUpdates((current) => [createPublishedUpdate(form), ...current])
    setForm(emptyPublisherForm)
  }

  function simulateRuntimeUpdate() {
    const template = liveTemplates[updates.length % liveTemplates.length]
    setUpdates((current) => [createRuntimeUpdate(template), ...current])
  }

  function markAllRead() {
    setUpdates((current) =>
      current.map((update) => ({
        ...update,
        unread: false,
      })),
    )
  }

  return (
    <main className="app-shell">
      <Sidebar />

      <section className="workspace">
        <Topbar
          onMarkAllRead={markAllRead}
          onSimulateRuntimeUpdate={simulateRuntimeUpdate}
        />

        <Metrics
          highPriorityCount={highPriorityCount}
          unreadCount={unreadCount}
        />

        <div className="content-grid">
          <NotificationFeed
            activeFilter={activeFilter}
            apiError={apiStatus.error}
            filters={notificationFilters}
            isLoading={apiStatus.isLoading}
            onFilterChange={setActiveFilter}
            updates={filteredUpdates}
          />

          <aside className="operations-column">
            <PublisherForm
              form={form}
              onChange={setForm}
              onSubmit={publishUpdate}
            />
            <DeliveryRouting
              channel={channel}
              onChannelChange={setChannel}
            />
          </aside>
        </div>
      </section>
    </main>
  )
}

export default App
