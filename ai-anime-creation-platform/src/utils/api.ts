const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

export type AuthResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    plan: string;
  };
};

export const apiClient = {
  signup: async (payload: { name: string; email: string; password: string }): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return response.json();
  },

  generateScript: async (token: string, payload: { concept: string; episodes: number; tone: string }) => {
    const response = await fetch(`${API_BASE_URL}/ai/script`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return response.json();
  },
};