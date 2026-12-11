const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const API_BASE_URL = (
  configuredApiUrl ||
  (import.meta.env.DEV ? "http://localhost:5000/api" : "")
).replace(/\/+$/, "");
const SESSION_KEY = "servoraSession";

export function getSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    return session?.token && session?.user ? session : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

export function dashboardPathForRole(role) {
  if (role === "admin") return "/admin/dashboard";
  if (role === "worker") return "/worker/dashboard";
  return "/customer/dashboard";
}

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      "VITE_API_URL is not configured. Set it in Vercel to your Render API URL ending in /api."
    );
  }

  const { token, headers: requestHeaders, body: requestBody, ...requestOptions } =
    options;
  const headers = {
    Accept: "application/json",
    ...requestHeaders
  };

  let body = requestBody;
  if (body !== undefined && typeof body !== "string") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...requestOptions,
      headers,
      body
    });
  } catch {
    throw new Error(
      `Cannot connect to ${API_BASE_URL}. Check that the Render API is running and that its CORS_ORIGINS includes this Vercel site's origin.`
    );
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : { message: await response.text() };

  if (!response.ok) {
    if (response.status === 401 && token) {
      clearSession();
      window.location.replace("/login");
    }

    throw new Error(data.message || `Request failed (${response.status}).`);
  }

  return data;
}
