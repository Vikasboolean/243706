function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Campus notification navigation">
      <div className="brand">
        
        <div>
          <strong>CampusNotification</strong>
          <span>Placement </span>
        </div>
      </div>

      <nav className="nav-list" aria-label="Main">
        <a className="active" href="#live-feed">
          Live feed
        </a>
        <a href="#publisher">Publisher</a>
        <a href="#results">Results</a>
        <a href="#settings">Settings</a>
      </nav>

      <div className="sidebar-panel">
        <span className="panel-label">Delivery status</span>
        <strong>98.4%</strong>
        <p>Messages delivered across app, email, and SMS channels.</p>
      </div>
    </aside>
  )
}

export default Sidebar
