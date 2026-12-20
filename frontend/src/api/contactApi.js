const API_BASE = '/api/contacts';

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const contactApi = {
  getAll: () => fetch(API_BASE).then(handleResponse),
  getById: (id) => fetch(`${API_BASE}/${id}`).then(handleResponse),
  getStats: () => fetch(`${API_BASE}/stats`).then(handleResponse),
  create: (contact) =>
    fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact),
    }).then(handleResponse),
  update: (id, contact) =>
    fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact),
    }).then(handleResponse),
  remove: (id) =>
    fetch(`${API_BASE}/${id}`, { method: 'DELETE' }).then(handleResponse),
  toggleFavourite: (id) =>
    fetch(`${API_BASE}/${id}/favourite`, { method: 'PATCH' }).then(handleResponse),
  exportCsvUrl: () => `${API_BASE}/export`,
  importCsv: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${API_BASE}/import`, {
      method: 'POST',
      body: formData,
    }).then(handleResponse);
  },
};
