const AUTH_STORAGE_KEY = "crowd-management-auth";

export function expireSession() {
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    console.warn("Failed to remove auth ");
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("crowd-management:session-expired"));
  }
}
