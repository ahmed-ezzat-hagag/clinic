import { request } from './api';

export const login = (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const register = (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
export const refreshToken = () => request('/auth/refresh', { method: 'POST', credentials: 'include' });
export const logout = () => request('/auth/logout', { method: 'POST', credentials: 'include' });
