const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export async function getSiteContent() {
  const response = await fetch(`${API_BASE_URL}/api/site-content/`);
  if (!response.ok) {
    throw new Error("Unable to load website content.");
  }
  return response.json();
}

export async function submitContactRequest(payload) {
  const response = await fetch(`${API_BASE_URL}/api/contact-requests/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const fieldError = Object.values(data).flat().find(Boolean);
    throw new Error(data.detail || data.non_field_errors?.[0] || fieldError || "Please check the form and try again.");
  }
  return data;
}
