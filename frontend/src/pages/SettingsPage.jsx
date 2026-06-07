import { useAuthStore } from '../store/authStore';

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Settings</h2>
        <p className="mt-1 text-sm text-slate-500">Your account preferences and clinic settings.</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Profile</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Name</p>
            <p className="mt-1 text-base font-medium text-slate-900">{user?.name || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="mt-1 text-base font-medium text-slate-900">{user?.email || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Role</p>
            <p className="mt-1 text-base font-medium text-slate-900">{user?.role || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
