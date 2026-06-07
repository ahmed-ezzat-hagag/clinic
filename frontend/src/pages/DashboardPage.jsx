import { useQuery } from '@tanstack/react-query';
import { fetchDashboard } from '../services/clinicApi';
import Loading from '../components/Loading';

const stats = [
  { key: 'totalPatients', label: 'Patients' },
  { key: 'totalDoctors', label: 'Doctors' },
  { key: 'totalAppointments', label: 'Appointments' }
];

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });

  if (isLoading) return <Loading />;
  if (error) return <div className="rounded-3xl bg-white p-8 shadow-sm">Failed to load dashboard</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.key} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">{data[stat.key]}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Today&apos;s Schedule</h2>
        <div className="mt-4 space-y-4">
          {data.todaysAppointments.length ? (
            data.todaysAppointments.map((appointment) => (
              <div key={appointment._id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{appointment.patient.name}</p>
                    <p className="text-sm text-slate-500">{appointment.doctor.name}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
                    {appointment.status}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{new Date(appointment.appointmentDate).toLocaleString()}</p>
              </div>
            ))
          ) : (
            <p className="text-slate-500">No appointments scheduled for today.</p>
          )}
        </div>
      </div>
    </div>
  );
}
