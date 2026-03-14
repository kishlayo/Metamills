const TOKEN_KEY = "metamills_token";

function getToken() {
  return localStorage.getItem(TOKEN_KEY) ?? "";
}

function setToken(token) {
  if (!token) {
    localStorage.removeItem(TOKEN_KEY);
    return;
  }
  localStorage.setItem(TOKEN_KEY, token);
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers ?? {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(path, {
    ...options,
    headers,
  });
  if (!response.ok) {
    let message = "Request failed";
    try {
      const payload = await response.json();
      message = payload.message ?? message;
    } catch {
      message = "Request failed";
    }
    throw new Error(message);
  }
  return response.json();
}

export async function loginRequest(payload) {
  const result = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  setToken(result.token);
  return result;
}

export async function loadSession() {
  return request("/api/auth/session");
}

export async function logoutRequest() {
  try {
    await request("/api/auth/logout", { method: "POST" });
  } finally {
    setToken("");
  }
}

export async function updatePreferences(payload) {
  return request("/api/user/preferences", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function fetchDashboard() {
  return request("/api/dashboard");
}

export async function fetchEnterprise() {
  return request("/api/enterprise");
}

export async function fetchMaterialHistory() {
  return request("/api/material/history");
}

export async function classifyMaterial(payload) {
  return request("/api/material/classify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchDigitalThread() {
  return request("/api/digital-thread");
}

export async function createDigitalBatch(payload) {
  return request("/api/digital-thread/batches", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function createDigitalLog(payload) {
  return request("/api/digital-thread/logs", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function generateReport() {
  return request("/api/reports/generate", { method: "POST" });
}
