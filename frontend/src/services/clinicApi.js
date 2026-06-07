import { request } from './api';

export const fetchDashboard = () => request('/dashboard');
export const fetchDoctors = () => request('/doctors');
export const createDoctor = (payload) => request('/doctors', { method: 'POST', body: JSON.stringify(payload) });

export const fetchPatients = () => request('/patients');
export const createPatient = (payload) => request('/patients', { method: 'POST', body: JSON.stringify(payload) });

export const fetchAppointments = () => request('/appointments');
export const createAppointment = (payload) => request('/appointments', { method: 'POST', body: JSON.stringify(payload) });
export const cancelAppointment = (id) => request(`/appointments/${id}`, { method: 'DELETE' });

export const fetchInvoices = () => request('/billing');
export const createInvoice = (payload) => request('/billing', { method: 'POST', body: JSON.stringify(payload) });
export const payInvoice = (id) => request(`/billing/${id}/pay`, { method: 'POST' });
