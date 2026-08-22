const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

/**
 * Sends an email using provided credentials or Clerk session token
 */
export const sendEmail = async ({ auth, message, token }) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const payload = { message };
  if (auth && auth.user) {
    payload.auth = auth;
  }

  const response = await fetch(`${API_BASE_URL}/api/send-email`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to send email");
  }

  return data;
};

/**
 * Verifies email credentials with the backend
 */
export const verifyCredentials = async (auth) => {
  const response = await fetch(`${API_BASE_URL}/api/verify-credentials`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ auth }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Credential verification failed");
  }

  return data;
};

/**
 * Fetches user configuration from MongoDB
 */
export const fetchUserConfig = async (token) => {
  if (!token) return null;
  const response = await fetch(`${API_BASE_URL}/api/user-config`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) return null;
  const data = await response.json();
  return data.config;
};

/**
 * Saves user configuration to MongoDB
 */
export const saveUserConfig = async (config, token) => {
  const response = await fetch(`${API_BASE_URL}/api/user-config`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(config),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to save configuration");
  }
  return data;
};

/**
 * Fetches send logs from MongoDB
 */
export const fetchEmailLogs = async (token) => {
  if (!token) return [];
  const response = await fetch(`${API_BASE_URL}/api/email-logs`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) return [];
  const data = await response.json();
  return data.logs || [];
};
