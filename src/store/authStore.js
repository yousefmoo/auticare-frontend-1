import { create } from "zustand";
import { STORAGE_KEYS } from "../utils/constants";

// Mock users for demo purposes
export const MOCK_USERS = {
  doctor: {
    id: 1,
    email: "doctor@auticare.com",
    password: "doctor123",
    role: "doctor",
    name: "Dr. Smith",
    avatar: null,
  },
  therapist: {
    id: 2,
    email: "therapist@auticare.com",
    password: "therapist123",
    role: "therapist",
    name: "Jane Therapist",
    avatar: null,
  },
  parent: {
    id: 3,
    email: "parent@auticare.com",
    password: "parent123",
    role: "parent",
    name: "John Parent",
    avatar: null,
  },
};

// Auth store using Zustand
export const useAuthStore = create((set) => ({
  // State
  isAuthenticated: false,
  user: null,
  role: null,
  loading: false,
  error: null,

  // Actions
  login: (userData) => {
    set({
      isAuthenticated: true,
      user: userData,
      role: userData.role,
      loading: false,
      error: null,
    });
    // Persist to localStorage
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
      role: null,
      loading: false,
      error: null,
    });
    // Clear localStorage
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  // Initialize from localStorage
  initAuth: () => {
    const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (userData) {
      const user = JSON.parse(userData);
      set({
        isAuthenticated: true,
        user,
        role: user.role,
      });
    }
  },
}));
