const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function ingestCountry(country){
  const res = await fetch(`${API_BASE}/api/ingest?country=${encodeURIComponent(country)}`, { method: "POST" });
  return res.json();
}

export async function getProvinces(country){
  const res = await fetch(`${API_BASE}/api/provinces?country=${encodeURIComponent(country)}`);
  return res.json();
}

export async function getUniversities(country, state_province){
  let url = `${API_BASE}/api/universities?country=${encodeURIComponent(country)}`;
  if(state_province) url += `&state_province=${encodeURIComponent(state_province)}`;
  const res = await fetch(url);
  return res.json();
}
