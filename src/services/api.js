import { expireSession } from "./session";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://hiring-dev.internal.kloudspot.com/api";

export async function apiRequest(path, { method = "GET", body, token, siteId } = {}) {
  const url = new URL(`${API_BASE_URL}${path}`);
  let activeSiteId = siteId;
  let activeToken = token;
  if (activeSiteId === undefined && !["/sites", "/auth/login"].includes(path.split("?")[0])) {
    try {
      activeSiteId = localStorage.getItem("crowd-management-site-id");
    } catch {
      activeSiteId = null;
    }
  }
  if (activeToken === undefined && path.split("?")[0] !== "/auth/login") {
    try {
      activeToken = JSON.parse(localStorage.getItem("crowd-management-auth") || "null")?.token;
    } catch {
      activeToken = null;
    }
  }
  if (activeSiteId) url.searchParams.set("siteId", activeSiteId);

  const response = await fetch(url, {
    method,
    headers: {
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(activeToken ? { Authorization: `Bearer ${activeToken}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  
  const responseBody = await response.json().catch(() => null);

  const apiError =
    responseBody?.errorMessage ||
    responseBody?.data?.errorMessage ||
    responseBody?.message ||
    responseBody?.error;
  if (!response.ok || apiError) {
    const errorMessage = String(apiError || "");
    const tokenRejected =
      response.status === 401 ||
      /token.*(?:invalid|expired)|(?:invalid|expired).*token|jwt.*expired/i.test(errorMessage);
    if (activeToken && path.split("?")[0] !== "/auth/login" && tokenRejected) {
      expireSession();
    }
    throw new Error(
      apiError || `Request failed (${response.status})`,
    );
  }
  return responseBody;
}
