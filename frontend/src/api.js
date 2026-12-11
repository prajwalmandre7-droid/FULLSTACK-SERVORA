const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";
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
    throw new Error("Cannot connect to the server. Check that the backend is running.");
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
