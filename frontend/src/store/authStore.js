import { create } from 'zustand';

const persistedToken = localStorage.getItem('clinic_accessToken');
const persistedUser = localStorage.getItem('clinic_user');

export const useAuthStore = create((set) => ({
  user: persistedUser ? JSON.parse(persistedUser) : null,
  accessToken: persistedToken || null,
  setUser: (user) => {
    localStorage.setItem('clinic_user', JSON.stringify(user));
    set({ user });
  },
  setAccessToken: (token) => {
    localStorage.setItem('clinic_accessToken', token);
    set({ accessToken: token });
  },
  clearAuth: () => {
    localStorage.removeItem('clinic_accessToken');
    localStorage.removeItem('clinic_user');
    set({ user: null, accessToken: null });
  }
}));
