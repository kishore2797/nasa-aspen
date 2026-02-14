import { useState, useEffect } from 'react';

function App() {
  const [missions, setMissions] = useState([]);
  const [activities, setActivities] = useState([]);

  const fetchAll = async () => {
    const [m, a] = await Promise.all([
      fetch('/api/aspen/missions').then(r => r.json()),
      fetch('/api/aspen/activities').then(r => r.json()),
    ]);
    setMissions(m);
    setActivities(a);
  };

  useEffect(() => { fetchAll(); }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', borderBottom: '2px solid #fc3d21', paddingBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>📋 ASPEN</h1>
        <p style={{ margin: '0.25rem 0 0', color: '#8b92a8' }}>AI-Assisted Mission Planner</p>
      </header>

      <section style={{ marginBottom: '2rem' }}>
        <h3>Missions</h3>
        {missions.map(m => (
          <div key={m.id} style={{ background: '#12162e', border: '1px solid #1e2749', borderRadius: 6, padding: '1rem', marginBottom: '0.5rem' }}>{m.name}</div>
        ))}
      </section>

      <section>
        <h3>Activities (Timeline)</h3>
        {activities.map(a => (
          <div key={a.id} style={{ background: '#12162e', border: '1px solid #1e2749', borderRadius: 6, padding: '0.5rem 1rem', marginBottom: '0.5rem' }}>
            {a.name} · {a.start}–{a.start + a.duration} min · {a.type}
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
