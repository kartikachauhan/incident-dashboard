import React from 'react';
import IncidentsDashboard from './features/incidents/IncidentsDashboard';

function App() {

  return (
    <div className="container">
      <div className="space-y">
        <header className="headerTop">
          <div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Incident Dashboard</h1>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>Real-time monitoring & remediation</div>
          </div>
        </header>

        <IncidentsDashboard />
      </div>
    </div>
  )
}

export default App
