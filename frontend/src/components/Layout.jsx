import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useToastStore } from '../store/toastStore';

const navItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Patients', to: '/patients' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Billing', to: '/billing' },
  { label: 'Settings', to: '/settings' }
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const showToast = useToastStore((state) => state.showToast);
  const user = useAuthStore((state) => state.user);

  const handleLogout = () => {
    clearAuth();
    showToast('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-72 border-r border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Clinic Admin</h1>
          <p className="mt-1 text-sm text-slate-500">Manage appointments, doctors, patients, and billing.</p>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-12 border-t border-slate-200 pt-6">
          <div className="text-sm text-slate-500">Signed in as</div>
          <div className="mt-2 font-semibold text-slate-900">{user?.name || 'User'}</div>
          <button onClick={handleLogout} className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Welcome back{user ? `, ${user.name}` : ''}</h2>
            <p className="text-sm text-slate-500">Use the sidebar to manage clinic operations.</p>
          </div>
        </div>
        <div className="space-y-6">{children || <Outlet />}</div>
      </main>
    </div>
  );
}
