const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = text ? { message: text } : null;
  }

  if (!response.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

export const STATUSES = ["Pending", "In Progress", "Resolved"];

export async function getComplaints(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      params.set(key, String(value).trim());
    }
  });

  const query = params.toString();
  const data = await request(`/complaints${query ? `?${query}` : ""}`);
  return Array.isArray(data) ? data : data?.complaints || [];
}

export async function getComplaintById(id) {
  return request(`/complaints/${encodeURIComponent(id)}`);
}

export async function createComplaint(payload) {
  return request("/complaints", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateComplaint(id, payload) {
  return request(`/complaints/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteComplaint(id) {
  return request(`/complaints/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
