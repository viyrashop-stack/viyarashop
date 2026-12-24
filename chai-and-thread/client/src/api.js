const DEFAULT_API_URL = 'https://veyra-api.onrender.com/api';
const API_BASE = import.meta.env.VITE_API_URL || DEFAULT_API_URL;

if (!import.meta.env.VITE_API_URL) {
  console.warn('[Veyra] VITE_API_URL not set; using', DEFAULT_API_URL);
}

export { API_BASE };

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(API_BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}
export const rs = (n) => '₹' + Number(n).toLocaleString('en-IN');
