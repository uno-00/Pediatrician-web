const ADMIN_SESSION_KEY = "littlecare_admin_session";
const ADMIN_SESSION_EXPIRES_KEY = "littlecare_admin_session_expires";
const ADMIN_FAILED_ATTEMPTS_KEY = "littlecare_admin_failed_attempts";
const ADMIN_LOCKED_UNTIL_KEY = "littlecare_admin_locked_until";

const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 5 * 60 * 1000;
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

const getExpectedCredentials = () => {
  const username = import.meta.env.VITE_ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME;
  const password = import.meta.env.VITE_ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  return { username, password };
};

export const loginAdmin = (username: string, password: string): boolean => {
  if (isAdminLocked()) {
    return false;
  }

  const expected = getExpectedCredentials();
  const isValid = username === expected.username && password === expected.password;

  if (isValid) {
    localStorage.setItem(ADMIN_SESSION_KEY, "true");
    localStorage.setItem(ADMIN_SESSION_EXPIRES_KEY, String(Date.now() + SESSION_DURATION_MS));
    localStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
    localStorage.removeItem(ADMIN_LOCKED_UNTIL_KEY);
  } else {
    const failedAttempts = Number(localStorage.getItem(ADMIN_FAILED_ATTEMPTS_KEY) || "0") + 1;
    localStorage.setItem(ADMIN_FAILED_ATTEMPTS_KEY, String(failedAttempts));

    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      localStorage.setItem(ADMIN_LOCKED_UNTIL_KEY, String(Date.now() + LOCKOUT_WINDOW_MS));
      localStorage.removeItem(ADMIN_FAILED_ATTEMPTS_KEY);
    }
  }

  return isValid;
};

export const logoutAdmin = () => {
  localStorage.removeItem(ADMIN_SESSION_KEY);
  localStorage.removeItem(ADMIN_SESSION_EXPIRES_KEY);
};

export const isAdminAuthenticated = (): boolean => {
  const hasSession = localStorage.getItem(ADMIN_SESSION_KEY) === "true";
  const expiresAt = Number(localStorage.getItem(ADMIN_SESSION_EXPIRES_KEY) || "0");

  if (!hasSession || !expiresAt || Date.now() > expiresAt) {
    logoutAdmin();
    return false;
  }

  return true;
};

export const isAdminLocked = (): boolean => {
  const lockedUntil = Number(localStorage.getItem(ADMIN_LOCKED_UNTIL_KEY) || "0");
  if (!lockedUntil) {
    return false;
  }

  if (Date.now() >= lockedUntil) {
    localStorage.removeItem(ADMIN_LOCKED_UNTIL_KEY);
    return false;
  }

  return true;
};
