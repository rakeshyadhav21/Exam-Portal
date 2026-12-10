const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1").replace(/\/$/, "");

let accessTokenProvider = () => null;
export const setAccessTokenProvider = (provider) => {
  accessTokenProvider = typeof provider === "function" ? provider : () => null;
};

export class ApiError extends Error {
  constructor(message, { status = 0, code = "API_ERROR", details = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  if (options.body !== undefined && options.body !== null && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const token = accessTokenProvider();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch (error) {
    throw new ApiError("Unable to reach the server. Check your connection.", {
      code: "NETWORK_ERROR",
      details: error,
    });
  }

  if (response.status === 204 || response.status === 205) return null;

  const contentType = response.headers.get("content-type") || "";
  let payload;
  if (contentType.includes("application/json")) {
    payload = await response.json().catch(() => null);
  } else {
    payload = await response.text().catch(() => "");
  }

  if (!response.ok) {
    const message = typeof payload === "string"
      ? payload || `Request failed (${response.status}).`
      : payload?.message || `Request failed (${response.status}).`;
    throw new ApiError(message, {
      status: response.status,
      code: payload?.code || "REQUEST_FAILED",
      details: payload?.details || null,
    });
  }

  return payload;
}

export const api = {
  get: (path, options = {}) => request(path, { ...options, method: "GET" }),
  post: (path, body, options = {}) => request(path, {
    ...options,
    method: "POST",
    body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
  }),
  put: (path, body, options = {}) => request(path, {
    ...options,
    method: "PUT",
    body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
  }),
  patch: (path, body, options = {}) => request(path, {
    ...options,
    method: "PATCH",
    body: body instanceof FormData ? body : JSON.stringify(body ?? {}),
  }),
  delete: (path, options = {}) => request(path, { ...options, method: "DELETE" }),
};
