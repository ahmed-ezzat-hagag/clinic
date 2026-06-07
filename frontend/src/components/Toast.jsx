export default function Toast({ message, type }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-lg shadow-slate-900/10">
      <p className="text-sm font-medium text-slate-900">{message}</p>
    </div>
  );
}
