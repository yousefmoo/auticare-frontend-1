import apiClient from "./client";
import { API_ENDPOINTS } from "../utils/constants";
import { MOCK_USERS } from "../store/authStore";

/**
 * Login with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise} User data
 */
export const login = async (email, password) => {
  // MOCK: Replace with real API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = Object.values(MOCK_USERS).find(
        (u) => u.email === email && u.password === password,
      );
      if (user) {
        const { password, ...userWithoutPassword } = user;
        void password;
        resolve(userWithoutPassword);
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000);
  });

  // REAL API CALL (uncomment when backend is ready):
  // return apiClient.post(API_ENDPOINTS.AUTH.LOGIN, { email, password })
};

/**
 * Register new user
 * @param {Object} userData
 * @returns {Promise} User data
 */
export const register = async (userData) => {
  return apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
};

/**
 * Logout current user
 * @returns {Promise}
 */
export const logout = async () => {
  return apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
};
