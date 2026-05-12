const API_BASE = 'http://localhost:3001';

export async function fetchInterviews() {
  const res = await fetch(`${API_BASE}/interviews`);
  if (!res.ok) throw new Error('Failed to fetch interviews');
  return res.json();
}

export async function fetchInterview(id) {
  const res = await fetch(`${API_BASE}/interviews/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to fetch interview');
  return res.json();
}

export async function createInterview(data) {
  const res = await fetch(`${API_BASE}/interviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Failed to create interview');
  }
  return res.json();
}

export async function updateInterview(id, data) {
  const res = await fetch(`${API_BASE}/interviews/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update interview');
  return res.json();
}

export async function deleteInterview(id) {
  const res = await fetch(`${API_BASE}/interviews/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete interview');
}

export async function fetchAggregations() {
  const res = await fetch(`${API_BASE}/aggregations`);
  if (!res.ok) throw new Error('Failed to fetch aggregations');
  return res.json();
}

export async function fetchTagSuggestions() {
  const res = await fetch(`${API_BASE}/interviews/meta/tags`);
  if (!res.ok) throw new Error('Failed to fetch tag suggestions');
  return res.json();
}
