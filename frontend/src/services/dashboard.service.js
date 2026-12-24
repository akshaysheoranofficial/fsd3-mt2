const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export async function getDashboardStats() {
  const response = await fetch(`${API_BASE_URL}/dashboard`);

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      (data && data.message) ||
        `Request failed with status ${response.status}`
    );
  }

  return data;
}
