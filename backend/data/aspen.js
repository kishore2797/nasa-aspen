let missions = [];
let activities = [];

export function createMission(name) {
  const m = { id: `M-${Date.now()}`, name: name || 'Mission', createdAt: new Date().toISOString() };
  missions.unshift(m);
  return m;
}

export function getMissions() { return missions; }

export function addActivity(missionId, name, start, duration, type) {
  const a = { id: `A-${Date.now()}`, missionId, name, start: start || 0, duration: duration || 60, type: type || 'science' };
  activities.push(a);
  return a;
}

export function getActivities(missionId) {
  return missionId ? activities.filter(a => a.missionId === missionId) : activities;
}

export function optimize(missionId) {
  const acts = activities.filter(a => a.missionId === missionId);
  acts.sort((a, b) => a.start - b.start);
  return { optimized: true, count: acts.length };
}
