import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createInvoice, fetchAppointments, fetchInvoices, payInvoice } from '../services/clinicApi';
import Loading from '../components/Loading';
import { useToastStore } from '../store/toastStore';

export default function BillingPage() {
  const queryClient = useQueryClient();
  const showToast = useToastStore((state) => state.showToast);
  const [form, setForm] = useState({ appointment: '', description: '', price: '', dueDate: '' });

  const { data: invoices = [], isLoading, error } = useQuery({ queryKey: ['invoices'], queryFn: fetchInvoices });
  const { data: appointments = [] } = useQuery({ queryKey: ['appointments'], queryFn: fetchAppointments });

  const createMutation = useMutation({
    mutationFn: createInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries(['invoices']);
      showToast('Invoice created successfully');
      setForm({ appointment: '', description: '', price: '', dueDate: '' });
    },
    onError: (err) => showToast(err.message || 'Unable to create invoice', 'error')
  });

  const payMutation = useMutation({
    mutationFn: payInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries(['invoices']);
      showToast('Invoice payment recorded');
    },
    onError: (err) => showToast(err.message || 'Unable to process payment', 'error')
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    createMutation.mutate({
      appointment: form.appointment,
      items: [{ description: form.description, price: Number(form.price) }],
      dueDate: form.dueDate || undefined
    });
  };

  if (isLoading) return <Loading />;
  if (error) return <div className="rounded-3xl bg-white p-8 shadow-sm">Unable to load invoices</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Create invoice</h2>
          <p className="mt-1 text-sm text-slate-500">Generate billing for completed appointments.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Appointment</label>
              <select value={form.appointment} onChange={(e) => setForm({ ...form, appointment: e.target.value })} className="mt-2 w-full" required>
                <option value="">Select appointment</option>
                {appointments.map((appointment) => (
                  <option key={appointment._id} value={appointment._id}>{appointment.patient?.name} — {appointment.doctor?.name} on {new Date(appointment.appointmentDate).toLocaleDateString()}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-2 w-full" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">Price</label>
                <input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-2 w-full" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Due date</label>
                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="mt-2 w-full" />
              </div>
            </div>
            <button type="submit" disabled={createMutation.isLoading} className="inline-flex items-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-70">
              {createMutation.isLoading ? 'Creating...' : 'Create invoice'}
            </button>
          </form>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Recent invoices</h2>
          <p className="mt-1 text-sm text-slate-500">Review billing status and complete payments.</p>
          <div className="mt-6 space-y-4">
            {invoices.length ? (
              invoices.map((invoice) => (
                <div key={invoice._id} className="rounded-3xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900">Invoice #{invoice._id.slice(-6)}</h3>
                      <p className="text-sm text-slate-500">{invoice.patient?.name || 'Patient'}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">{invoice.status}</span>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase text-slate-400">Total</p>
                      <p className="text-sm text-slate-700">${invoice.total?.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase text-slate-400">Due</p>
                      <p className="text-sm text-slate-700">{invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                  {invoice.status !== 'paid' ? (
                    <button onClick={() => payMutation.mutate(invoice._id)} className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600">
                      Mark as paid
                    </button>
                  ) : (
                    <div className="mt-4 text-sm font-semibold text-emerald-700">Paid</div>
                  )}
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-500">No invoices found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
