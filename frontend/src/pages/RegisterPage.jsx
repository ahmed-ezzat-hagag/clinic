import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { register } from '../services/authApi';
import { useAuthStore } from '../store/authStore';
import { useToastStore } from '../store/toastStore';

export default function RegisterPage() {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const showToast = useToastStore((state) => state.showToast);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient' });

  const mutation = useMutation({
    mutationFn: (payload) => register(payload),
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      setUser(data.user);
      showToast('Account created successfully');
      navigate('/');
    },
    onError: (error) => showToast(error.message || 'Registration failed')
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
        <h1 className="text-2xl font-semibold text-slate-900">Create an account</h1>
        <p className="mt-2 text-sm text-slate-500">Register and manage clinic operations securely.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Full name</span>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Email</span>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Password</span>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-2 w-full" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Role</span>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="mt-2 w-full">
              <option value="patient">Patient</option>
              <option value="receptionist">Receptionist</option>
              <option value="doctor">Doctor</option>
            </select>
          </label>
          <button type="submit" disabled={mutation.isLoading} className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70">
            {mutation.isLoading ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          Already registered?{' '}
          <button type="button" onClick={() => navigate('/login')} className="font-semibold text-primary hover:underline">
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
