function Metrics({ highPriorityCount, unreadCount }) {
  return (
    <section className="metrics" aria-label="Platform metrics">
      <article>
        <span>Unread alerts</span>
        <strong>{unreadCount}</strong>
      </article>
      <article>
        <span>High priority</span>
        <strong>{highPriorityCount}</strong>
      </article>
      <article>
        <span>Active drives</span>
        <strong>7</strong>
      </article>
      <article>
        <span>Student reach</span>
        <strong>4,280</strong>
      </article>
    </section>
  )
}

export default Metrics
