function NotificationFeed({
  activeFilter,
  apiError,
  filters,
  isLoading,
  onFilterChange,
  updates,
}) {
  return (
    <section className="feed-column" id="live-feed">
      <div className="section-head">
        <div>
          <p className="eyebrow">Student inbox</p>
          <h2>Live notifications</h2>
        </div>
        <div className="filter-tabs" role="tablist" aria-label="Filter updates">
          {filters.map((filter) => (
            <button
              className={activeFilter === filter ? 'selected' : ''}
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {(isLoading || apiError) && (
        <div className={`feed-status ${apiError ? 'error' : ''}`}>
          {isLoading
            ? 'Loading notifications from placement API...'
            : `Using fallback notifications. ${apiError}`}
        </div>
      )}

      <div className="feed-list">
        {updates.map((update) => (
          <article
            className={`update-card ${update.unread ? 'unread' : ''}`}
            key={update.id}
          >
            <div className="update-main">
              <div>
                <span className={`type-pill ${update.type.toLowerCase()}`}>
                  {update.type}
                </span>
                <h3>{update.title}</h3>
              </div>
              <span className="time">{update.time}</span>
            </div>
            <p>{update.body}</p>
            <footer>
              <span>{update.company}</span>
              <span>{update.audience}</span>
              <span>{update.priority}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  )
}

export default NotificationFeed
