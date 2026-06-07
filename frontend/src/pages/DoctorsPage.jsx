import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createDoctor, fetchDoctors } from '../services/clinicApi';
import Loading from '../components/Loading';
import { useToastStore } from '../store/toastStore';

export default function DoctorsPage() {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  const [form, setForm] = useState({ name: '', email: '', specialization: '', day: '', from: '', to: '' });

  const { data = [], isLoading, error } = useQuery({ queryKey: ['doctors'], queryFn: fetchDoctors });

  const mutation = useMutation({
    mutationFn: createDoctor,
    onSuccess: () => {
      queryClient.invalidateQueries(['doctors']);
      showToast('Doctor added successfully');
      setForm({ name: '', email: '', specialization: '', day: '', from: '', to: '' });
    },
    onError: (err) => showToast(err.message || 'Unable to add doctor', 'error')
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate({
      name: form.name,
      email: form.email,
      specialization: form.specialization,
      workingHours: form.day && form.from && form.to ? [{ day: form.day, from: form.from, to: form.to }] : []
    });
  };

  if (isLoading) return <Loading />;
  if (error) return <div className="rounded-3xl bg-white p-8 shadow-sm">Unable to load doctors</div>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Doctors</h2>
        <p className="mt-1 text-sm text-slate-500">Manage doctor profiles, specializations, and availability.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Add new doctor</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Specialization</label>
              <input type="text" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Day</label>
                <input type="text" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className="mt-2 w-full" placeholder="Mon" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">From</label>
                <input type="text" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} className="mt-2 w-full" placeholder="09:00" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">To</label>
                <input type="text" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} className="mt-2 w-full" placeholder="17:00" />
              </div>
            </div>
            <button type="submit" disabled={mutation.isLoading} className="inline-flex items-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-70">
              {mutation.isLoading ? 'Saving...' : 'Add doctor'}
            </button>
          </form>
        </div>
        <div className="space-y-4">
          {data.length ? (
            data.map((doctor) => (
              <div key={doctor._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{doctor.name}</h3>
                    <p className="text-sm text-slate-500">{doctor.specialization}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
                    {doctor.workingHours?.length ? 'Available' : 'No schedule'}
                  </span>
                </div>
                <div className="mt-4 text-sm text-slate-600">
                  <div>Email: {doctor.email || 'Not provided'}</div>
                  {doctor.workingHours?.length ? (
                    <div className="mt-2 space-y-1">
                      {doctor.workingHours.map((slot, index) => (
                        <div key={index}>{slot.day}: {slot.from} - {slot.to}</div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">No doctors found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
