import api from "../../services/api";

export const authService = {
  async signup(name, email, password) {
    const response = await api.post("/auth/signup", {
      name,
      email,
      password,
    });
    return response.data;
  },

  async login(email, password) {
    const response = await api.post("/auth/login", {
      email,
      password,
    });
    return response.data; // Expected format: { access_token, token_type, user }
  },

  async forgotPassword(email) {
    const response = await api.post("/auth/forgot-password", {
      email,
    });
    return response.data;
  },

  async resetPassword(token, newPassword) {
    const response = await api.post("/auth/reset-password", {
      token,
      new_password: newPassword,
    });
    return response.data;
  },

  async getMe() {
    const response = await api.get("/auth/me");
    return response.data;
  },
};
