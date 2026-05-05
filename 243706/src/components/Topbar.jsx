function Topbar({ onMarkAllRead, onSimulateRuntimeUpdate }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Runtime campus updates</p>
        <h1>Placement notifications command center</h1>
      </div>
      <div className="topbar-actions">
        <button type="button" onClick={onMarkAllRead}>
          Mark read
        </button>
        <button
          className="primary-action"
          type="button"
          onClick={onSimulateRuntimeUpdate}
        >
          Send test update
        </button>
      </div>
    </header>
  )
}

export default Topbar
