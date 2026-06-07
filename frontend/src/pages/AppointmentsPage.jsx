import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createAppointment, fetchAppointments, fetchDoctors, fetchPatients, cancelAppointment } from '../services/clinicApi';
import Loading from '../components/Loading';
import { useToastStore } from '../store/toastStore';

export default function AppointmentsPage() {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  const [form, setForm] = useState({ patient: '', doctor: '', appointmentDate: '', reason: '' });

  const { data: appointments = [], isLoading, error } = useQuery({ queryKey: ['appointments'], queryFn: fetchAppointments });
  const { data: doctors = [] } = useQuery({ queryKey: ['doctors'], queryFn: fetchDoctors });
  const { data: patients = [] } = useQuery({ queryKey: ['patients'], queryFn: fetchPatients });

  const createMutation = useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries(['appointments']);
      showToast('Appointment booked successfully');
      setForm({ patient: '', doctor: '', appointmentDate: '', reason: '' });
    },
    onError: (err) => showToast(err.message || 'Unable to book appointment', 'error')
  });

  const cancelMutation = useMutation({
    mutationFn: cancelAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries(['appointments']);
      showToast('Appointment cancelled');
    },
    onError: (err) => showToast(err.message || 'Unable to cancel appointment', 'error')
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    createMutation.mutate({
      patient: form.patient,
      doctor: form.doctor,
      appointmentDate: form.appointmentDate,
      reason: form.reason
    });
  };

  const handleCancel = (id) => {
    cancelMutation.mutate(id);
  };

  if (isLoading) return <Loading />;
  if (error) return <div className="rounded-3xl bg-white p-8 shadow-sm">Unable to load appointments</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Book Appointment</h2>
          <p className="mt-1 text-sm text-slate-500">Create a new appointment for a patient with a doctor.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Patient</label>
              <select value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} className="mt-2 w-full" required>
                <option value="">Select patient</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>{patient.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Doctor</label>
              <select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className="mt-2 w-full" required>
                <option value="">Select doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>{doctor.name} — {doctor.specialization}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Date and time</label>
              <input type="datetime-local" value={form.appointmentDate} onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Reason</label>
              <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="mt-2 w-full min-h-[110px]" />
            </div>
            <button type="submit" disabled={createMutation.isLoading} className="inline-flex items-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-70">
              {createMutation.isLoading ? 'Booking...' : 'Book appointment'}
            </button>
          </form>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Upcoming appointments</h2>
          <p className="mt-1 text-sm text-slate-500">Track scheduled visits and cancel when needed.</p>
          <div className="mt-6 space-y-4">
            {appointments.length ? (
              appointments.map((appointment) => (
                <div key={appointment._id} className="rounded-3xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900">{appointment.patient?.name || 'Patient'}</h3>
                      <p className="text-sm text-slate-500">Dr. {appointment.doctor?.name || 'Doctor'}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">{appointment.status}</span>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase text-slate-400">Date</p>
                      <p className="text-sm text-slate-700">{new Date(appointment.appointmentDate).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase text-slate-400">Reason</p>
                      <p className="text-sm text-slate-700">{appointment.reason || '—'}</p>
                    </div>
                  </div>
                  <button onClick={() => handleCancel(appointment._id)} disabled={cancelMutation.isLoading} className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-70">
                    Cancel appointment
                  </button>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-500">No appointments scheduled.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
