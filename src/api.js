const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

async function fetchJSON(url, opts = {}) {
  const res = await fetch(url, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || res.statusText || 'Request failed');
  return data;
}

export async function listProducts(page = 1, limit = 24) {
  const url = `${API_BASE}/products?page=${page}&limit=${limit}`;
  return fetchJSON(url);
}

export async function uploadImageFile(file, name, category, metadata = {}) {
  const form = new FormData();
  form.append('file', file);
  form.append('name', name || 'Uploaded Product');
  form.append('category', category || 'unknown');
  form.append('metadata', JSON.stringify(metadata));

  const res = await fetch(`${API_BASE}/upload`, { method: 'POST', body: form });
  return res.json();
}

export async function uploadImageUrl(url, name, category) {
  const body = { url, name, category };
  const res = await fetch(`${API_BASE}/upload`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return res.json();
}

export async function searchByFile(file, k = 10) {
  const form = new FormData();
  form.append('file', file);
  form.append('k', k);
  const res = await fetch(`${API_BASE}/search`, { method: 'POST', body: form });
  return res.json();
}

export async function searchByUrl(url, k = 10) {
  const body = { url, k };
  const res = await fetch(`${API_BASE}/search`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return res.json();
}

export default { listProducts, uploadImageFile, uploadImageUrl, searchByFile, searchByUrl };