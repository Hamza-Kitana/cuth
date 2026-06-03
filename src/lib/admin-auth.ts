const SESSION_KEY = "salon-admin-session";

export const ADMIN_USERNAME = "admin";
export const ADMIN_PASSWORD = "admin123";

export function loginAdmin(username: string, password: string): boolean {
  if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(SESSION_KEY, "1");
    }
    return true;
  }
  return false;
}

export function logoutAdmin() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}
