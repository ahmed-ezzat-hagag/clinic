import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createPatient, fetchPatients } from '../services/clinicApi';
import Loading from '../components/Loading';
import { useToastStore } from '../store/toastStore';

export default function PatientsPage() {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  const [form, setForm] = useState({ name: '', email: '', phone: '', gender: 'male', dob: '', address: '' });

  const { data = [], isLoading, error } = useQuery({ queryKey: ['patients'], queryFn: fetchPatients });

  const mutation = useMutation({
    mutationFn: createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries(['patients']);
      showToast('Patient created successfully');
      setForm({ name: '', email: '', phone: '', gender: 'male', dob: '', address: '' });
    },
    onError: (err) => showToast(err.message || 'Unable to add patient', 'error')
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate({
      name: form.name,
      email: form.email,
      phone: form.phone,
      gender: form.gender,
      dob: form.dob,
      address: form.address
    });
  };

  if (isLoading) return <Loading />;
  if (error) return <div className="rounded-3xl bg-white p-8 shadow-sm">Unable to load patients</div>;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Patients</h2>
        <p className="mt-1 text-sm text-slate-500">Overview of registered patients and medical history.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Register new patient</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Phone</label>
              <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">Gender</label>
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-2 w-full">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Date of birth</label>
                <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="mt-2 w-full" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Address</label>
              <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-2 w-full" />
            </div>
            <button type="submit" disabled={mutation.isLoading} className="inline-flex items-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-70">
              {mutation.isLoading ? 'Saving...' : 'Add patient'}
            </button>
          </form>
        </div>
        <div className="space-y-4">
          {data.length ? (
            data.map((patient) => (
              <div key={patient._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{patient.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{patient.email}</p>
                <p className="mt-1 text-sm text-slate-500">Phone: {patient.phone}</p>
                <p className="mt-1 text-sm text-slate-500">Gender: {patient.gender}</p>
                {patient.address ? <p className="mt-1 text-sm text-slate-500">Address: {patient.address}</p> : null}
              </div>
            ))
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">No patients found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
